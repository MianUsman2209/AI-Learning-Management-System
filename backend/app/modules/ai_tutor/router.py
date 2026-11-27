from pydantic import BaseModel, Field
from fastapi import APIRouter

from app.core.dependencies import CurrentUser, DatabaseSession
from app.modules.ai_tutor.service import ask_tutor

router = APIRouter(prefix="/ai-tutor", tags=["AI tutor"])


class TutorQuestion(BaseModel):
    question: str = Field(min_length=2, max_length=2000)


@router.post("/chat")
def chat(payload: TutorQuestion, db: DatabaseSession, user: CurrentUser) -> dict[str, str]:
    return ask_tutor(db, user, payload.question)