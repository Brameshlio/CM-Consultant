"""
CM Consultant Backend - Configuration
"""
import os
from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent.parent
ENV_PATH = BASE_DIR / ".env"
load_dotenv(dotenv_path=ENV_PATH)


class Settings(BaseSettings):
    # Database
    DATABASE_URL: str = "sqlite:///./cm_consultant.db"

    # JWT
    SECRET_KEY: str = "dev-secret-key-not-for-production-use-9f8a7b6c5d4e3f2a"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours

    # CORS
    FRONTEND_URL: str = "http://localhost:5173"
    ADMIN_URL: str = "http://localhost:5174"

    # Admin defaults
    ADMIN_EMAIL: str = "admin@cmconsultant.in"
    ADMIN_PASSWORD: str = "Admin@123"
    ADMIN_NAME: str = "Chethan Gowda"

    model_config = SettingsConfigDict(env_file=str(ENV_PATH), extra="ignore")


settings = Settings()
