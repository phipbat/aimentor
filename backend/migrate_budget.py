"""
Migration สำหรับโควตาค่า AI ต่อผู้ใช้
รันครั้งเดียวหลังอัปโค้ดใหม่:  venv\\Scripts\\python.exe migrate_budget.py

เพิ่มคอลัมน์ token_budget_usd ให้ตาราง users
ผู้ใช้เดิมทุกคนจะเป็น NULL = ไม่จำกัด (พฤติกรรมเดิมไม่เปลี่ยน)

ตั้งโควตาให้ทุกคนพร้อมกันได้ด้วย (หน่วยเป็นดอลลาร์):
    venv\\Scripts\\python.exe migrate_budget.py --set-all 1
ยกเลิกโควตาของทุกคน:
    venv\\Scripts\\python.exe migrate_budget.py --unlimited-all

ผู้ใช้ที่สมัครใหม่หลังจากนี้จะได้ค่าตาม DEFAULT_USER_BUDGET_USD ใน .env
"""
import os
import sys

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy import text

from database import engine

print("Running budget migrations...")

with engine.connect() as conn:
    try:
        conn.execute(text("ALTER TABLE users ADD COLUMN token_budget_usd DOUBLE NULL"))
        print("- Added token_budget_usd column to users.")
    except Exception as e:
        message = str(e)
        if "Duplicate column name" in message or "1060" in message or "already exists" in message.lower():
            print("- Column token_budget_usd already exists in users.")
        else:
            print(f"- Could not add token_budget_usd to users: {e}")
    conn.commit()

# ตั้งค่าให้ผู้ใช้ทั้งหมดตาม argument ที่ส่งมา
args = sys.argv[1:]
if "--set-all" in args:
    index = args.index("--set-all")
    if index + 1 >= len(args):
        print("\nERROR: --set-all ต้องตามด้วยจำนวนเงิน เช่น --set-all 1")
        sys.exit(1)
    try:
        amount = float(args[index + 1])
    except ValueError:
        print(f"\nERROR: {args[index + 1]!r} ไม่ใช่ตัวเลข")
        sys.exit(1)

    with engine.connect() as conn:
        result = conn.execute(
            text("UPDATE users SET token_budget_usd = :amount"), {"amount": amount}
        )
        conn.commit()
    print(f"- Set budget to ${amount:.2f} for {result.rowcount} user(s).")

elif "--unlimited-all" in args:
    with engine.connect() as conn:
        result = conn.execute(text("UPDATE users SET token_budget_usd = NULL"))
        conn.commit()
    print(f"- Removed the budget limit for {result.rowcount} user(s).")

# แสดงสถานะปัจจุบัน
with engine.connect() as conn:
    rows = conn.execute(
        text("SELECT id, username, token_budget_usd FROM users ORDER BY id")
    ).fetchall()

print("\nCurrent budgets:")
for user_id, username, budget in rows:
    label = "unlimited" if budget is None else f"${budget:.2f}"
    print(f"  [{user_id}] {username}: {label}")

print("\nBudget migration completed successfully.")
