"""เพิ่ม chat_sessions.ai_mode — โหมดคิดทั่วไป / ตามเอกสาร

  .venv/bin/python migrate_session_ai_mode.py
"""
from sqlalchemy import text
from database import engine
import models


def column_exists(conn, table: str, column: str) -> bool:
    rows = conn.execute(text(f"SHOW COLUMNS FROM {table} LIKE :col"), {"col": column}).fetchall()
    return bool(rows)


def main():
    models.Base.metadata.create_all(bind=engine)
    with engine.begin() as conn:
        if not column_exists(conn, "chat_sessions", "ai_mode"):
            conn.execute(
                text(
                    "ALTER TABLE chat_sessions "
                    "ADD COLUMN ai_mode VARCHAR(16) NOT NULL DEFAULT 'general'"
                )
            )
            print("added chat_sessions.ai_mode")
        else:
            print("chat_sessions.ai_mode already exists")
    print("migrate_session_ai_mode finished")


if __name__ == "__main__":
    main()
