from sqlalchemy import exists, func, select
from sqlalchemy.orm import Session, selectinload

from app.models.course import Course
from app.models.progress import Enrollment, LessonProgress
from app.models.quiz import QuizAttempt


def completed_lesson_ids(db: Session, user_id: int) -> set[int]:
    return set(db.scalars(select(LessonProgress.lesson_id).where(LessonProgress.user_id == user_id)).all())


def mark_lesson_complete(db: Session, user_id: int, lesson_id: int) -> LessonProgress:
    progress = db.scalar(
        select(LessonProgress).where(
            LessonProgress.user_id == user_id,
            LessonProgress.lesson_id == lesson_id,
        )
    )
    if progress is None:
        progress = LessonProgress(user_id=user_id, lesson_id=lesson_id)
        db.add(progress)
        db.commit()
        db.refresh(progress)
    return progress


def enrolled_courses(db: Session, user_id: int) -> list[Course]:
    query = (
        select(Course)
        .join(Enrollment, Enrollment.course_id == Course.id)
        .where(Enrollment.user_id == user_id)
        .options(selectinload(Course.lessons), selectinload(Course.quizzes))
        .order_by(Enrollment.enrolled_at.desc())
    )
    return list(db.scalars(query).all())


def quiz_score_average(db: Session, user_id: int) -> int:
    average = db.scalar(
        select(func.avg(QuizAttempt.score * 100.0 / QuizAttempt.total))
        .where(QuizAttempt.user_id == user_id, QuizAttempt.total > 0)
    )
    return round(average or 0)


def is_enrolled(db: Session, user_id: int, course_id: int) -> bool:
    statement = select(exists().where(
        Enrollment.user_id == user_id,
        Enrollment.course_id == course_id,
    ))
    return bool(db.scalar(statement))