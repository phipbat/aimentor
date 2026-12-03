import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from database import engine
from sqlalchemy import text

print("Running database migrations...")
dialect_name = engine.name
print(f"Database dialect: {dialect_name}")

with engine.connect() as conn:
    # 1. Create chat_sessions table
    if dialect_name == "sqlite":
        try:
            conn.execute(text("""
            CREATE TABLE IF NOT EXISTS chat_sessions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name VARCHAR(255) NOT NULL,
                project_id INTEGER,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
            )
            """))
            print("- SQLite chat_sessions table verified/created.")
        except Exception as e:
            print(f"SQLite chat_sessions error: {e}")
    else:
        try:
            conn.execute(text("""
            CREATE TABLE IF NOT EXISTS chat_sessions (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                project_id INT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
            ) ENGINE=InnoDB CHARACTER SET utf8mb4;
            """))
            print("- MySQL chat_sessions table verified/created.")
        except Exception as e:
            print(f"MySQL chat_sessions error: {e}")

    # 2. Add session_id column to chat_logs if it doesn't exist
    has_session_id = False
    try:
        if dialect_name == "sqlite":
            conn.execute(text("ALTER TABLE chat_logs ADD COLUMN session_id INTEGER"))
        else:
            conn.execute(text("ALTER TABLE chat_logs ADD COLUMN session_id INT NULL"))
        print("- Added session_id column to chat_logs.")
    except Exception as e:
        if "Duplicate column name" in str(e) or "1060" in str(e) or "already exists" in str(e).lower():
            print("- Column session_id already exists in chat_logs.")
            has_session_id = True
        else:
            print(f"- Column session_id check/addition returned: {e}")
            has_session_id = True # Assume exists or handled

    # 3. Migrate data: Group existing messages by project_id into new sessions
    try:
        # Check if there are messages with NULL session_id
        unmigrated = conn.execute(text("SELECT COUNT(*) FROM chat_logs WHERE session_id IS NULL")).scalar()
        if unmigrated > 0:
            print(f"- Found {unmigrated} unmigrated messages. Migrating to sessions...")
            
            # Fetch unique project_id (and name if joined with projects) from chat_logs
            # We'll fetch all project_id values present in chat_logs
            rows = conn.execute(text("SELECT DISTINCT project_id FROM chat_logs WHERE session_id IS NULL")).fetchall()
            
            for row in rows:
                proj_id = row[0]
                session_name = "General Chat"
                
                if proj_id is not None:
                    # Fetch project name
                    p_name = conn.execute(text("SELECT name FROM projects WHERE id = :pid"), {"pid": proj_id}).scalar()
                    if p_name:
                        session_name = p_name
                
                # Insert a new chat session for this project/general
                if dialect_name == "sqlite":
                    res = conn.execute(
                        text("INSERT INTO chat_sessions (name, project_id) VALUES (:name, :pid)"),
                        {"name": session_name, "pid": proj_id}
                    )
                    # Get last insert id
                    session_id = conn.execute(text("SELECT last_insert_rowid()")).scalar()
                else:
                    res = conn.execute(
                        text("INSERT INTO chat_sessions (name, project_id) VALUES (:name, :pid)"),
                        {"name": session_name, "pid": proj_id}
                    )
                    # In MySQL, we can use LAST_INSERT_ID()
                    session_id = conn.execute(text("SELECT LAST_INSERT_ID()")).scalar()
                
                # Update all chat_logs with this project_id to point to the new session
                if proj_id is None:
                    conn.execute(
                        text("UPDATE chat_logs SET session_id = :sid WHERE project_id IS NULL AND session_id IS NULL"),
                        {"sid": session_id}
                    )
                else:
                    conn.execute(
                        text("UPDATE chat_logs SET session_id = :sid WHERE project_id = :pid AND session_id IS NULL"),
                        {"sid": session_id, "pid": proj_id}
                    )
                print(f"  * Created session '{session_name}' (ID: {session_id}) for project ID: {proj_id}")
            print("- Data migration to sessions completed.")
        else:
            print("- No unmigrated messages found.")
    except Exception as e:
        print(f"Error migrating chat logs to sessions: {e}")

    # 4. Add Foreign Key for session_id to chat_sessions on MySQL if not exists
    if dialect_name != "sqlite":
        try:
            conn.execute(text("""
            ALTER TABLE chat_logs 
            ADD CONSTRAINT fk_chat_logs_session_id 
            FOREIGN KEY (session_id) REFERENCES chat_sessions(id) 
            ON DELETE CASCADE
            """))
            print("- Added foreign key constraint for session_id in chat_logs.")
        except Exception as e:
            if "Duplicate foreign key constraint" in str(e) or "already exists" in str(e) or "1061" in str(e) or "1826" in str(e):
                print("- Foreign key constraint for session_id already exists.")
            else:
                print(f"- Error adding foreign key constraint for session_id: {e}")

    conn.commit()

print("Migrations completed successfully.")
