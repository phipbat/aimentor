"""เพิ่มโฟลเดอร์โปรเจกต์ + คอลัมน์ folder_id / uploaded_by ของไฟล์ — รันซ้ำได้ไม่พัง

  .venv/bin/python migrate_project_folders.py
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
        if not column_exists(conn, "project_documents", "folder_id"):
            conn.execute(
                text("ALTER TABLE project_documents ADD COLUMN folder_id INT NULL")
            )
            print("added project_documents.folder_id")
        else:
            print("project_documents.folder_id already exists")

        if not column_exists(conn, "project_documents", "uploaded_by"):
            conn.execute(
                text("ALTER TABLE project_documents ADD COLUMN uploaded_by INT NULL")
            )
            print("added project_documents.uploaded_by")
        else:
            print("project_documents.uploaded_by already exists")

        try:
            conn.execute(
                text(
                    "CREATE INDEX ix_project_documents_folder_id ON project_documents (folder_id)"
                )
            )
            print("added index on folder_id")
        except Exception as ex:
            print(f"folder_id index: {ex}")

        try:
            conn.execute(
                text(
                    "CREATE INDEX ix_project_documents_uploaded_by ON project_documents (uploaded_by)"
                )
            )
            print("added index on uploaded_by")
        except Exception as ex:
            print(f"uploaded_by index: {ex}")

    print("migrate_project_folders finished")


if __name__ == "__main__":
    main()
