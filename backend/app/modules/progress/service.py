from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.lesson import Lesson
from app.models.user import User
from app.modules.progress import repository
from app.schemas.course import CourseRead
from app.schemas.progress import ProgressSummary


def complete_lesson(db: Session, user: User, lesson_id: int) -> dict[str, bool]:
    lesson = db.get(Lesson, lesson_id)
    if lesson is None:
        raise HTTPException(status_code=404, detail="Lesson not found")
    if not repository.is_enrolled(db, user.id, lesson.course_id):
        raise HTTPException(status_code=403, detail="Enroll in this course before completing lessons")
    repository.mark_lesson_complete(db, user.id, lesson_id)
    return {"completed": True}


def get_summary(db: Session, user: User) -> ProgressSummary:
    courses = repository.enrolled_courses(db, user.id)
    completed_ids = repository.completed_lesson_ids(db, user.id)
    total = sum(len(course.lessons) for course in courses)
    enrolled_views = [
        CourseRead(
            id=course.id,
            slug=course.slug,
            title=course.title,
            description=course.description,
            category=course.category,
            level=course.level,
            image_url=course.image_url,
            duration_hours=course.duration_hours,
            lesson_count=len(course.lessons),
            lesson_titles=[lesson.title for lesson in course.lessons],
            quiz_ids=[quiz.id for quiz in course.quizzes],
            enrolled=True,
            progress_percent=round(
                sum(lesson.id in completed_ids for lesson in course.lessons) / len(course.lessons) * 100
            ) if course.lessons else 0,
        )
        for course in courses
    ]
    completed_in_enrollments = sum(
        lesson.id in completed_ids
        for course in courses
        for lesson in course.lessons
    )
    return ProgressSummary(
        enrolled_courses=len(courses),
        completed_lessons=completed_in_enrollments,
        total_lessons=total,
        average_quiz_score=repository.quiz_score_average(db, user.id),
        overall_progress=round(completed_in_enrollments / total * 100) if total else 0,
        courses=enrolled_views,
    )