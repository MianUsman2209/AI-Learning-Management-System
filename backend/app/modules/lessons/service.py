from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.modules.lessons.repository import completed_lesson_ids, list_lessons
from app.schemas.lesson import LessonRead


def get_lessons(db: Session, course_id: int, user_id: int) -> list[LessonRead]:
    lessons = list_lessons(db, course_id, user_id)
    if not lessons:
        from app.models.course import Course

        if db.get(Course, course_id) is None:
            raise HTTPException(status_code=404, detail="Course not found")
        raise HTTPException(status_code=403, detail="Enroll in this course to view its lessons")
    completed = completed_lesson_ids(db, user_id, [lesson.id for lesson in lessons])
    return [
        LessonRead(
            id=lesson.id,
            course_id=lesson.course_id,
            title=lesson.title,
            content=lesson.content,
            video_url=lesson.video_url,
            position=lesson.position,
            completed=lesson.id in completed,
        )
        for lesson in lessons
    ]