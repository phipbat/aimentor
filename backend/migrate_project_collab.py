"""เพิ่มตารางผู้ร่วม/สถานะ และคอลัมน์ share_token ของโปรเจกต์ — รันซ้ำได้ไม่พัง

  .venv/bin/python migrate_project_collab.py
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
        if not column_exists(conn, "projects", "share_token"):
            conn.execute(text("ALTER TABLE projects ADD COLUMN share_token VARCHAR(64) NULL"))
            print("added projects.share_token")
        else:
            print("projects.share_token already exists")
        try:
            conn.execute(text("CREATE UNIQUE INDEX ix_projects_share_token ON projects (share_token)"))
            print("added unique index on share_token")
        except Exception as ex:
            print(f"share_token index: {ex}")
    print("migrate_project_collab finished")


if __name__ == "__main__":
    main()
