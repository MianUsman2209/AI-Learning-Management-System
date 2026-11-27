from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict

REQUIRED_FRONTEND_ORIGINS = (
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://192.168.0.31:5173",
)


class Settings(BaseSettings):
    app_name: str = "AI Learning Management System"
    api_v1_prefix: str = "/api/v1"
    secret_key: str = "local-development-key-change-before-deploying"
    access_token_expire_minutes: int = 60
    database_url: str = "sqlite:///./ai_lms.db"
    frontend_origins: str = ",".join(REQUIRED_FRONTEND_ORIGINS)
    ai_provider: str = "none"
    gemini_api_key: str = ""
    gemini_model: str = "gemini-2.0-flash"
    ollama_base_url: str = "http://localhost:11434"
    ollama_model: str = "llama3.2"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origins(self) -> list[str]:
        configured = [origin.strip() for origin in self.frontend_origins.split(",") if origin.strip()]
        return list(dict.fromkeys([*REQUIRED_FRONTEND_ORIGINS, *configured]))


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()