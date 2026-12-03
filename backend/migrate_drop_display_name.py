"""ลบคอลัมน์ display_name ออกจากตาราง users เพราะซ้ำกับ username แล้ว รันซ้ำได้ไม่พัง"""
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
        if not column_exists(conn, "users", "display_name"):
            print("users.display_name already removed, nothing to do")
            print("migrate_drop_display_name finished")
            return

        # การลบคอลัมน์ย้อนกลับไม่ได้ ถ้ามีใครตั้งชื่อแสดงต่างจาก username ต้องเตือนก่อนลบ
        rows = conn.execute(
            text(
                "SELECT id, username, display_name FROM users "
                "WHERE display_name IS NOT NULL AND display_name <> '' AND display_name <> username"
            )
        ).fetchall()

        if rows:
            print(f"WARNING: {len(rows)} user(s) have a display_name different from their username:")
            for row in rows:
                print(f"  id={row[0]}  username={row[1]!r}  display_name={row[2]!r}")
            print("These values will be lost. Re-run with CONFIRM=1 to drop anyway.")
            import os

            if os.getenv("CONFIRM") != "1":
                print("Aborted. Nothing was changed.")
                return

        conn.execute(text("ALTER TABLE users DROP COLUMN display_name"))
        print("dropped column users.display_name")

    print("migrate_drop_display_name finished")


if __name__ == "__main__":
    main()
