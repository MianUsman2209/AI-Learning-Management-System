from fastapi import APIRouter

from app.core.dependencies import CurrentUser, DatabaseSession
from app.modules.progress.service import complete_lesson, get_summary
from app.schemas.progress import ProgressSummary

router = APIRouter(prefix="/progress", tags=["progress"])


@router.get("", response_model=ProgressSummary)
def summary(db: DatabaseSession, user: CurrentUser) -> ProgressSummary:
    return get_summary(db, user)


@router.post("/lessons/{lesson_id}/complete", status_code=200)
def finish_lesson(lesson_id: int, db: DatabaseSession, user: CurrentUser) -> dict[str, bool]:
    return complete_lesson(db, user, lesson_id)