import os
from pydantic import BaseModel

class Settings(BaseModel):
    # App Settings
    APP_NAME: str = os.getenv("APP_NAME", "SYNAPSE AI OS")
    ENV: str = os.getenv("ENV", "development")
    
    # CORS Settings
    ALLOWED_ORIGINS: str = os.getenv("ALLOWED_ORIGINS", "*")
    
    # File Upload Config
    MAX_UPLOAD_SIZE: int = int(os.getenv("MAX_UPLOAD_SIZE", 10 * 1024 * 1024)) # 10MB
    ALLOWED_EXTENSIONS: set = {"pdf", "docx"}
    
    # Database Config (Abstracted for future Postgres)
    DB_URL: str = os.getenv("DB_URL", "sqlite:///data/synapse.db")

config = Settings()
