"""เพิ่มคอลัมน์ full_name ให้ตาราง users รันซ้ำได้ไม่พัง"""
from sqlalchemy import text

from database import engine


def column_exists(conn, table: str, column: str) -> bool:
    row = conn.execute(
        text(
            "SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS "
            "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = :t AND COLUMN_NAME = :c"
        ),
        {"t": table, "c": column},
    ).first()
    return row is not None


def main():
    with engine.begin() as conn:
        if column_exists(conn, "users", "full_name"):
            print("users.full_name already exists, nothing to do")
        else:
            # ต้องยอมให้เป็น NULL เพราะบัญชีเดิมสมัครไว้ก่อนมีช่องนี้
            conn.execute(text("ALTER TABLE users ADD COLUMN full_name VARCHAR(255) NULL"))
            print("added column users.full_name")

        total = conn.execute(text("SELECT COUNT(*) FROM users")).scalar()
        blank = conn.execute(text("SELECT COUNT(*) FROM users WHERE full_name IS NULL")).scalar()
        print(f"users total {total}, without full_name {blank}")

    print("migrate_full_name finished")


if __name__ == "__main__":
    main()
