"""เพิ่มคอลัมน์ email ให้ตาราง users รันซ้ำได้ไม่พัง"""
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


def index_exists(conn, table: str, index: str) -> bool:
    row = conn.execute(
        text(
            "SELECT 1 FROM INFORMATION_SCHEMA.STATISTICS "
            "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = :t AND INDEX_NAME = :i"
        ),
        {"t": table, "i": index},
    ).first()
    return row is not None


def main():
    with engine.begin() as conn:
        if column_exists(conn, "users", "email"):
            print("users.email already exists, nothing to do")
        else:
            # ต้องยอมให้เป็น NULL เพราะบัญชีเดิมยังไม่มีอีเมล ถ้าบังคับ NOT NULL จะ migrate ไม่ผ่าน
            conn.execute(text("ALTER TABLE users ADD COLUMN email VARCHAR(255) NULL"))
            print("added column users.email")

        if index_exists(conn, "users", "ix_users_email"):
            print("index ix_users_email already exists")
        else:
            conn.execute(text("CREATE INDEX ix_users_email ON users (email)"))
            print("created index ix_users_email")

        total = conn.execute(text("SELECT COUNT(*) FROM users")).scalar()
        blank = conn.execute(text("SELECT COUNT(*) FROM users WHERE email IS NULL")).scalar()
        print(f"users total {total}, without email {blank}")

    print("migrate_email finished")


if __name__ == "__main__":
    main()
