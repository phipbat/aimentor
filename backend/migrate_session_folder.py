"""เพิ่ม chat_sessions.context_folder_id — ผูกห้องแชทกับโฟลเดอร์โปรเจกต์

  .venv/bin/python migrate_session_folder.py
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
        if not column_exists(conn, "chat_sessions", "context_folder_id"):
            conn.execute(
                text("ALTER TABLE chat_sessions ADD COLUMN context_folder_id INT NULL")
            )
            print("added chat_sessions.context_folder_id")
        else:
            print("chat_sessions.context_folder_id already exists")
        try:
            conn.execute(
                text(
                    "CREATE INDEX ix_chat_sessions_context_folder_id "
                    "ON chat_sessions (context_folder_id)"
                )
            )
            print("added index on context_folder_id")
        except Exception as ex:
            print(f"context_folder_id index: {ex}")
    print("migrate_session_folder finished")


if __name__ == "__main__":
    main()
