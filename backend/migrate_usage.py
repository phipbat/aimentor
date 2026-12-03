"""
Migration สำหรับระบบนับ token
รันครั้งเดียวหลังอัปโค้ดใหม่:  venv\\Scripts\\python.exe migrate_usage.py

เพิ่มคอลัมน์ prompt_tokens และ completion_tokens ให้ตาราง chat_logs
ข้อความเดิมที่บันทึกไว้ก่อนหน้านี้จะเป็น NULL (ไม่มีข้อมูล token)
ซึ่งถูกต้องแล้ว เพราะตอนนั้นระบบยังไม่ได้เก็บค่าจาก OpenAI
"""
import os
import sys

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy import text

from database import engine

print("Running token usage migrations...")


def add_column(conn, table: str, column: str):
    try:
        conn.execute(text(f"ALTER TABLE {table} ADD COLUMN {column} INT NULL"))
        print(f"- Added {column} column to {table}.")
    except Exception as e:
        message = str(e)
        if "Duplicate column name" in message or "1060" in message or "already exists" in message.lower():
            print(f"- Column {column} already exists in {table}.")
        else:
            print(f"- Could not add {column} to {table}: {e}")


with engine.connect() as conn:
    add_column(conn, "chat_logs", "prompt_tokens")
    add_column(conn, "chat_logs", "completion_tokens")
    conn.commit()

print("Token usage migration completed successfully.")
