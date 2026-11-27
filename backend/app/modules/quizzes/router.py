from fastapi import APIRouter

from app.core.dependencies import CurrentUser, DatabaseSession
from app.modules.quizzes.service import list_quizzes, submit_quiz
from app.schemas.quiz import QuizRead, QuizResult, QuizSubmission

router = APIRouter(tags=["quizzes"])


@router.get("/courses/{course_id}/quizzes", response_model=list[QuizRead])
def quizzes(course_id: int, db: DatabaseSession, user: CurrentUser) -> list[QuizRead]:
    return list_quizzes(db, course_id, user)


@router.post("/quizzes/{quiz_id}/submit", response_model=QuizResult)
def submit(
    quiz_id: int,
    payload: QuizSubmission,
    db: DatabaseSession,
    user: CurrentUser,
) -> QuizResult:
    return submit_quiz(db, quiz_id, user, payload)