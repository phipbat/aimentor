"""รีเซ็ตรหัสทุกบัญชีเป็น 12345678 แล้วทดสอบ login ทั้งในโค้ดและผ่าน HTTP local

  .venv\\Scripts\\python.exe reset_passwords_and_check_login.py
"""
from __future__ import annotations

import json
import os
import urllib.error
import urllib.request

from dotenv import load_dotenv

load_dotenv()

from controllers.auth_controller import hash_password, login_user, verify_password
from database import SessionLocal
from models import User

NEW_PASSWORD = "12345678"


def main() -> None:
    print("DB_HOST=", os.getenv("DB_HOST"))
    print("DB_NAME=", os.getenv("DB_NAME"))
    print("DB_USER=", os.getenv("DB_USER"))
    print("cwd=", os.getcwd())

    db = SessionLocal()
    users = db.query(User).all()
    print("users=", len(users))
    hashed = hash_password(NEW_PASSWORD)
    for user in users:
        user.password_hash = hashed
    db.commit()

    for user in users:
        ok = verify_password(NEW_PASSWORD, user.password_hash)
        print(f"  verify {user.email or user.username}: {ok}")

    # ทดสอบ login ในโค้ดตรง ๆ (ไม่ผ่าน IIS)
    sample = users[0] if users else None
    if sample and sample.email:
        try:
            result = login_user(sample.email, NEW_PASSWORD, db)
            print("login_user OK:", sample.email, "token_len=", len(result.get("access_token") or ""))
        except Exception as ex:
            print("login_user FAIL:", ex)

    # ทดสอบผ่าน API ที่ service ฟังอยู่
    payload = json.dumps(
        {"email": (sample.email if sample and sample.email else "phipbat@gmail.com"), "password": NEW_PASSWORD}
    ).encode("utf-8")
    for url in (
        "http://127.0.0.1:8000/api/auth/login",
        "http://127.0.0.1:8000/aimentor/api/auth/login",
    ):
        req = urllib.request.Request(
            url,
            data=payload,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=10) as res:
                body = res.read().decode("utf-8", errors="replace")
                print(f"HTTP {url} -> {res.status} {body[:120]}")
        except urllib.error.HTTPError as ex:
            detail = ex.read().decode("utf-8", errors="replace")
            print(f"HTTP {url} -> {ex.code} {detail[:300]}")
        except Exception as ex:
            print(f"HTTP {url} -> ERROR {ex}")

    db.close()
    print("done — login ด้วยอีเมลเต็ม + รหัส 12345678")


if __name__ == "__main__":
    main()
