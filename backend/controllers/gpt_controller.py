import os
import time
from typing import Optional, Tuple

import httpx
from dotenv import load_dotenv

load_dotenv()

OPENAI_API_URL = "https://api.openai.com/v1/chat/completions"
DEFAULT_MODEL = "gpt-4o-mini"
MAX_RETRIES = 2
RETRY_DELAY_SECONDS = 2

# ราคาต่อ 1 ล้าน token หน่วยเป็นดอลลาร์สหรัฐ
# ค่าเริ่มต้นคือเรตของ gpt-4o-mini แต่ราคาของ OpenAI เปลี่ยนได้ตลอดและต่างกันตามรุ่น
# ถ้าเปลี่ยน OPENAI_MODEL หรือ OpenAI ปรับราคา ให้ตั้งค่าสองตัวนี้ใน .env ด้วย
#   OPENAI_INPUT_PRICE_PER_1M=0.15
#   OPENAI_OUTPUT_PRICE_PER_1M=0.60
DEFAULT_INPUT_PRICE_PER_1M = 0.15
DEFAULT_OUTPUT_PRICE_PER_1M = 0.60

def get_model_name() -> str:
    return os.getenv("OPENAI_MODEL", DEFAULT_MODEL)

def _read_price(env_name: str, fallback: float) -> float:
    """ค่าใน .env ที่พิมพ์ผิดต้องไม่ทำให้ทั้งหน้าพัง ให้ถอยไปใช้ค่าเริ่มต้นแทน"""
    raw = os.getenv(env_name, "").strip()
    if not raw:
        return fallback
    try:
        return float(raw)
    except ValueError:
        print(f"{env_name} is not a number ({raw!r}), falling back to {fallback}")
        return fallback

def get_pricing() -> dict:
    return {
        "input_per_1m": _read_price("OPENAI_INPUT_PRICE_PER_1M", DEFAULT_INPUT_PRICE_PER_1M),
        "output_per_1m": _read_price("OPENAI_OUTPUT_PRICE_PER_1M", DEFAULT_OUTPUT_PRICE_PER_1M),
    }

def estimate_cost_usd(prompt_tokens: int, completion_tokens: int) -> float:
    pricing = get_pricing()
    cost = (
        prompt_tokens / 1_000_000 * pricing["input_per_1m"]
        + completion_tokens / 1_000_000 * pricing["output_per_1m"]
    )
    return round(cost, 6)

def query_gpt(system_instruction: str, messages: list) -> str:
    """คืนเฉพาะข้อความ สำหรับที่เรียกที่ไม่สนใจจำนวน token"""
    text, _usage = query_gpt_with_usage(system_instruction, messages)
    return text

def query_gpt_with_usage(system_instruction: str, messages: list) -> Tuple[str, Optional[dict]]:
    """
    Sends a messages payload and system instructions to the OpenAI Chat Completions API
    and returns the text response together with the token usage reported by OpenAI.

    messages ใช้รูปแบบของ OpenAI: [{"role": "user" | "assistant", "content": "..."}]
    ถ้าเจอ error ชั่วคราว (429 หรือ 5xx) จะลองส่งซ้ำให้อัตโนมัติ
    usage เป็น None เมื่อเรียกไม่สำเร็จ จะได้ไม่นับ token ของ request ที่ล้มเหลว
    """
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        return "คำเตือน: ขออภัยครับ ไม่พบ OPENAI_API_KEY ในไฟล์กำหนดค่าคอนฟิก (.env)", None

    model = get_model_name()
    payload_data = {
        "model": model,
        "messages": [{"role": "system", "content": system_instruction}] + messages
    }
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }

    last_status = None
    try:
        with httpx.Client(timeout=60.0) as client:
            for attempt in range(MAX_RETRIES + 1):
                res = client.post(OPENAI_API_URL, json=payload_data, headers=headers)
                if res.status_code == 200:
                    data = res.json()
                    return data["choices"][0]["message"]["content"], data.get("usage")

                last_status = res.status_code
                print(f"OpenAI API error (Status {res.status_code}): {res.text}")

                # 429 = ใช้งานหนาแน่น, 5xx = ฝั่งผู้ให้บริการมีปัญหาชั่วคราว ทั้งคู่ลองใหม่ได้
                is_temporary = res.status_code == 429 or res.status_code >= 500
                if is_temporary and attempt < MAX_RETRIES:
                    time.sleep(RETRY_DELAY_SECONDS * (attempt + 1))
                    continue
                break

        if last_status == 429:
            return "ขออภัยครับ ขณะนี้ปริมาณการใช้งานหนาแน่น หรือโควตาการใช้งานของระบบเต็มแล้ว โปรดรอสักครู่แล้วลองส่งข้อความใหม่อีกครั้งครับ", None
        if last_status is not None and last_status >= 500:
            return "ขออภัยครับ ขณะนี้บริการ AI มีผู้ใช้งานหนาแน่นเป็นพิเศษ โปรดรอสักครู่แล้วลองส่งข้อความใหม่อีกครั้งครับ", None
        return "ขออภัยครับ เกิดข้อผิดพลาดในการประมวลผลคำตอบจาก AI ชั่วคราว โปรดลองส่งข้อความใหม่อีกครั้งในภายหลังครับ", None
    except Exception as ex:
        print(f"OpenAI connection failed: {ex}")
        return "ขออภัยครับ ระบบไม่สามารถเชื่อมต่อกับบริการ AI ได้ในขณะนี้ โปรดลองใหม่อีกครั้งภายหลังครับ", None
