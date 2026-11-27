from fastapi import APIRouter

from app.core.dependencies import CurrentUser, DatabaseSession
from app.modules.lessons.service import get_lessons
from app.schemas.lesson import LessonRead

router = APIRouter(prefix="/courses/{course_id}/lessons", tags=["lessons"])


@router.get("", response_model=list[LessonRead])
def lessons(course_id: int, db: DatabaseSession, user: CurrentUser) -> list[LessonRead]:
    return get_lessons(db, course_id, user.id)