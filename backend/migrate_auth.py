"""
Migration สำหรับระบบ login
รันครั้งเดียวหลังอัปโค้ดใหม่:  venv\\Scripts\\python.exe migrate_auth.py

สิ่งที่ทำ
  1. สร้างตาราง users
  2. เพิ่มคอลัมน์ user_id ให้ projects และ chat_sessions
  3. สร้างบัญชีผู้ดูแลคนแรก แล้วโอนโปรเจกต์/ห้องแชทเดิมทั้งหมดไปเป็นของบัญชีนี้
     (ข้อมูลเดิมจะไม่หายไปไหน แค่ต้อง login ด้วยบัญชีนี้ถึงจะเห็น)

กำหนดบัญชีเองได้ด้วย ADMIN_USERNAME / ADMIN_PASSWORD ใน .env
ถ้าไม่กำหนดรหัสผ่าน สคริปต์จะสุ่มให้แล้วพิมพ์ออกมาบนหน้าจอครั้งเดียว
"""
import os
import secrets
import sys

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy import text

import models
from controllers.auth_controller import hash_password
from database import SessionLocal, engine
from models import User

print("Running auth migrations...")

# 1. สร้างตารางที่ยังไม่มี (users) — ตารางเดิมที่มีอยู่แล้วจะไม่ถูกแตะ
models.Base.metadata.create_all(bind=engine)
print("- users table verified/created.")


def add_user_id_column(conn, table: str):
    try:
        conn.execute(text(f"ALTER TABLE {table} ADD COLUMN user_id INT NULL"))
        print(f"- Added user_id column to {table}.")
    except Exception as e:
        message = str(e)
        if "Duplicate column name" in message or "1060" in message or "already exists" in message.lower():
            print(f"- Column user_id already exists in {table}.")
        else:
            print(f"- Could not add user_id to {table}: {e}")


def add_user_id_foreign_key(conn, table: str):
    try:
        conn.execute(text(f"""
        ALTER TABLE {table}
        ADD CONSTRAINT fk_{table}_user_id
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
        """))
        print(f"- Added foreign key for user_id in {table}.")
    except Exception as e:
        message = str(e)
        if "Duplicate" in message or "already exists" in message or "1061" in message or "1826" in message:
            print(f"- Foreign key for user_id already exists in {table}.")
        else:
            print(f"- Could not add foreign key for user_id in {table}: {e}")


# 2. เพิ่มคอลัมน์ user_id
with engine.connect() as conn:
    add_user_id_column(conn, "projects")
    add_user_id_column(conn, "chat_sessions")
    conn.commit()

# 3. สร้างบัญชีผู้ดูแล แล้วโอนข้อมูลเดิมมาเป็นของบัญชีนี้
db = SessionLocal()
try:
    username = os.getenv("ADMIN_USERNAME", "admin").strip().lower()
    admin = db.query(User).filter(User.username == username).first()

    if admin:
        print(f"- Admin account '{username}' already exists (id={admin.id}).")
        generated_password = None
    else:
        password = os.getenv("ADMIN_PASSWORD", "").strip()
        generated_password = None
        if not password:
            password = secrets.token_urlsafe(9)
            generated_password = password

        admin = User(
            username=username,
            email=os.getenv("ADMIN_EMAIL") or None,
            password_hash=hash_password(password),
        )
        db.add(admin)
        db.commit()
        db.refresh(admin)
        print(f"- Created admin account '{username}' (id={admin.id}).")

    # โอนข้อมูลที่ยังไม่มีเจ้าของ
    with engine.connect() as conn:
        for table in ("projects", "chat_sessions"):
            result = conn.execute(
                text(f"UPDATE {table} SET user_id = :uid WHERE user_id IS NULL"),
                {"uid": admin.id},
            )
            print(f"- Assigned {result.rowcount} orphan rows in {table} to '{username}'.")
        conn.commit()

    # 4. ผูก foreign key หลังจากไม่มีแถวที่ user_id เป็น NULL แล้ว
    with engine.connect() as conn:
        add_user_id_foreign_key(conn, "projects")
        add_user_id_foreign_key(conn, "chat_sessions")
        conn.commit()

    print("\nAuth migration completed successfully.")
    if generated_password:
        print("=" * 60)
        print(f"  Username: {username}")
        print(f"  Password: {generated_password}")
        print("  จดรหัสนี้ไว้ ระบบจะไม่แสดงอีก และควรเปลี่ยนหลัง login ครั้งแรก")
        print("=" * 60)
finally:
    db.close()
