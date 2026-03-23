from __future__ import annotations

from typing import Optional

from pydantic import AnyHttpUrl, Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_env: str = Field(default="dev", alias="APP_ENV")
    app_base_url: Optional[AnyHttpUrl] = Field(default=None, alias="APP_BASE_URL")

    telegram_bot_token: str = Field(alias="TELEGRAM_BOT_TOKEN")
    telegram_required_channel: str = Field(
        alias="TELEGRAM_REQUIRED_CHANNEL",
        description="Channel username like @hotlinefinance or numeric chat_id like -100123...",
    )

    telegram_webhook_url: Optional[AnyHttpUrl] = Field(default=None, alias="TELEGRAM_WEBHOOK_URL")
    telegram_webhook_secret: Optional[str] = Field(default=None, alias="TELEGRAM_WEBHOOK_SECRET")
    telegram_use_polling: bool = Field(default=False, alias="TELEGRAM_USE_POLLING")

    database_url: str = Field(default="sqlite+aiosqlite:///./data/app.db", alias="DATABASE_URL")

    admin_session_secret: str = Field(default="change-me", alias="ADMIN_SESSION_SECRET")
    admin_basic_user: str = Field(default="admin", alias="ADMIN_BASIC_USER")
    admin_basic_password: str = Field(default="admin", alias="ADMIN_BASIC_PASSWORD")

    log_level: str = Field(default="INFO", alias="LOG_LEVEL")


settings = Settings()

