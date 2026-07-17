import sqlite3
import os

# Use DB_URL env var to derive path, fallback to local data/
DB_URL = os.getenv("DB_URL", "sqlite:///data/synapse.db")
# Extract file path from sqlite URL: sqlite:////absolute or sqlite:///relative
if DB_URL.startswith("sqlite:////"):
    DB_PATH = DB_URL[len("sqlite:///"):]   # absolute path
elif DB_URL.startswith("sqlite:///"):
    DB_PATH = DB_URL[len("sqlite:///"):]   # relative path
else:
    DB_PATH = "data/synapse.db"

DB_DIR = os.path.dirname(os.path.abspath(DB_PATH))


def init_db():
    os.makedirs(DB_DIR, exist_ok=True)

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # Settings table (key-value store for simplicity)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT
        )
    ''')

    # Analytics table to store historical data
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS analytics_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            event_type TEXT NOT NULL,
            score REAL,
            metadata TEXT
        )
    ''')

    # Seed default settings if empty
    cursor.execute('SELECT COUNT(*) FROM settings')
    if cursor.fetchone()[0] == 0:
        default_settings = {
            "profileName": "Guest User",
            "careerGoal": "Senior Engineer",
            "preferredTech": "React, Python",
            "aiStrictness": "medium",
            "theme": "dark",
            "emailNotifications": "true"
        }
        for k, v in default_settings.items():
            cursor.execute('INSERT INTO settings (key, value) VALUES (?, ?)', (k, v))

    conn.commit()
    conn.close()


def get_connection():
    os.makedirs(DB_DIR, exist_ok=True)
    return sqlite3.connect(DB_PATH)
