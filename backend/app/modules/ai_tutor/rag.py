from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.lesson import Lesson
from app.models.progress import Enrollment


def retrieve_course_context(db: Session, user_id: int, question: str, limit: int = 4) -> str:
    enrolled_ids = select(Enrollment.course_id).where(Enrollment.user_id == user_id)
    lessons = db.scalars(select(Lesson).where(Lesson.course_id.in_(enrolled_ids)).limit(100)).all()
    terms = {term.strip(".,?!:;").lower() for term in question.split() if len(term) > 3}
    ranked = sorted(
        lessons,
        key=lambda lesson: sum(
            term in f"{lesson.title} {lesson.content}".lower() for term in terms
        ),
        reverse=True,
    )
    matches = [lesson for lesson in ranked[:limit] if lesson.content.strip()]
    return "\n\n".join(f"Lesson: {lesson.title}\n{lesson.content[:2500]}" for lesson in matches)