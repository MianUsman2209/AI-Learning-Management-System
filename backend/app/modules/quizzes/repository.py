from sqlalchemy import exists, select
from sqlalchemy.orm import Session

from app.models.progress import Enrollment
from app.models.quiz import Quiz, QuizAttempt


def list_quizzes(db: Session, course_id: int, user_id: int) -> list[Quiz]:
    enrolled = exists().where(
        Enrollment.course_id == course_id,
        Enrollment.user_id == user_id,
    )
    return list(db.scalars(select(Quiz).where(Quiz.course_id == course_id, enrolled)).all())


def get_quiz(db: Session, quiz_id: int) -> Quiz | None:
    return db.get(Quiz, quiz_id)


def save_attempt(db: Session, user_id: int, quiz_id: int, score: int, total: int) -> QuizAttempt:
    attempt = QuizAttempt(user_id=user_id, quiz_id=quiz_id, score=score, total=total)
    db.add(attempt)
    db.commit()
    db.refresh(attempt)
    return attempt