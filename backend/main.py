from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import uvicorn
import os
import threading

# Import database engine and Base to bind tables
from database import engine
import models
from sqlalchemy import text

# Import routers
from routers import auth_router, chat_router, office_router
from skills import router as expert_router

# Create tables
models.Base.metadata.create_all(bind=engine)


def _ensure_column(table: str, column: str, ddl: str) -> None:
    """เพิ่มคอลัมน์ที่โค้ดใหม่ต้องการ ถ้ายังไม่มี — กัน bootstrap 500 หลังอัปเดต"""
    try:
        with engine.begin() as conn:
            rows = conn.execute(text(f"SHOW COLUMNS FROM {table} LIKE :col"), {"col": column}).fetchall()
            if rows:
                return
            conn.execute(text(ddl))
            print(f"DB: added {table}.{column}")
    except Exception as ex:
        print(f"DB: could not ensure {table}.{column}: {ex}")


_ensure_column(
    "chat_sessions",
    "context_folder_id",
    "ALTER TABLE chat_sessions ADD COLUMN context_folder_id INT NULL",
)
_ensure_column(
    "chat_sessions",
    "ai_mode",
    "ALTER TABLE chat_sessions ADD COLUMN ai_mode VARCHAR(16) NOT NULL DEFAULT 'general'",
)

# Create uploads folder if not exists
os.makedirs("uploads", exist_ok=True)


def _preconvert_pdfs():
    # แปลงในเธรดพื้นหลัง ไม่งั้นเปิดเซิร์ฟเวอร์โลคอลต้องรอ Word ทีละไฟล์ก่อน API พร้อม
    try:
        import glob
        from controllers.chat_controller import convert_docx_to_pdf
        docx_files = glob.glob(os.path.join("uploads", "*.docx"))
        for docx_path in docx_files:
            pdf_path = os.path.splitext(docx_path)[0] + ".pdf"
            if not os.path.exists(pdf_path):
                print(f"Pre-converting existing file: {docx_path} -> {pdf_path}")
                convert_docx_to_pdf(docx_path, pdf_path)
        print("Startup pre-conversion check completed.")
    except Exception as e:
        print(f"Error pre-converting DOCX files on startup: {e}")


@asynccontextmanager
async def lifespan(_app: FastAPI):
    threading.Thread(target=_preconvert_pdfs, daemon=True).start()
    yield


app = FastAPI(title="AI Mentor API", lifespan=lifespan)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount uploads static folder
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")


# Include Routers
app.include_router(auth_router.router)
app.include_router(chat_router.router)
# ตัวแก้ไข Word อิสระ (SuperDoc ในเบราว์เซอร์) — รับไฟล์ .docx ที่แก้แล้วมาบันทึก
app.include_router(office_router.router)
app.include_router(expert_router.router)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "message": "Welcome to AI Mentor API",
        "database": "MySQL"
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
