from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.lesson import Lesson
from app.models.progress import Enrollment, LessonProgress


def list_lessons(db: Session, course_id: int, user_id: int) -> list[Lesson]:
    statement = (
        select(Lesson)
        .join(Enrollment, Enrollment.course_id == Lesson.course_id)
        .where(Lesson.course_id == course_id, Enrollment.user_id == user_id)
        .order_by(Lesson.position)
    )
    return list(db.scalars(statement).all())


def completed_lesson_ids(db: Session, user_id: int, lesson_ids: list[int]) -> set[int]:
    if not lesson_ids:
        return set()
    return set(
        db.scalars(
            select(LessonProgress.lesson_id).where(
                LessonProgress.user_id == user_id,
                LessonProgress.lesson_id.in_(lesson_ids),
            )
        ).all()
    )