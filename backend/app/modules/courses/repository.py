from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.models.course import Course
from app.models.progress import Enrollment


def list_courses(db: Session) -> list[Course]:
    return list(
        db.scalars(
            select(Course)
            .where(Course.published.is_(True))
            .options(selectinload(Course.lessons), selectinload(Course.quizzes))
        ).all()
    )


def get_course(db: Session, course_id: int) -> Course | None:
    return db.scalar(
        select(Course)
        .where(Course.id == course_id)
        .options(selectinload(Course.lessons), selectinload(Course.quizzes))
    )


def get_enrollment(db: Session, user_id: int, course_id: int) -> Enrollment | None:
    return db.scalar(select(Enrollment).where(Enrollment.user_id == user_id, Enrollment.course_id == course_id))


def enroll(db: Session, user_id: int, course_id: int) -> Enrollment:
    enrollment = Enrollment(user_id=user_id, course_id=course_id)
    db.add(enrollment)
    db.commit()
    db.refresh(enrollment)
    return enrollment