from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.course import Course
from app.models.user import User
from app.modules.courses import repository
from app.modules.progress.repository import completed_lesson_ids
from app.schemas.course import CourseRead


def _course_read(
    course: Course,
    enrolled: bool,
    done_ids: set[int] | None = None,
) -> CourseRead:
    done_ids = done_ids or set()
    lesson_count = len(course.lessons)
    completed = sum(1 for lesson in course.lessons if lesson.id in done_ids)
    return CourseRead(
        id=course.id,
        slug=course.slug,
        title=course.title,
        description=course.description,
        category=course.category,
        level=course.level,
        image_url=course.image_url,
        duration_hours=course.duration_hours,
        lesson_count=lesson_count,
        lesson_titles=[lesson.title for lesson in course.lessons],
        quiz_ids=[quiz.id for quiz in course.quizzes],
        enrolled=enrolled,
        progress_percent=round(completed / lesson_count * 100) if lesson_count else 0,
    )


def list_courses(db: Session, user: User | None, category: str | None = None) -> list[CourseRead]:
    courses = repository.list_courses(db)
    done_ids = completed_lesson_ids(db, user.id) if user else set()
    return [
        _course_read(
            course,
            bool(user and repository.get_enrollment(db, user.id, course.id)),
            done_ids,
        )
        for course in courses
        if category is None or course.category.lower() == category.lower()
    ]


def get_course(db: Session, course_id: int, user: User | None) -> CourseRead:
    course = repository.get_course(db, course_id)
    if course is None:
        raise HTTPException(status_code=404, detail="Course not found")
    done_ids = completed_lesson_ids(db, user.id) if user else set()
    return _course_read(
        course,
        bool(user and repository.get_enrollment(db, user.id, course.id)),
        done_ids,
    )


def enroll(db: Session, course_id: int, user: User) -> CourseRead:
    course = repository.get_course(db, course_id)
    if course is None or not course.published:
        raise HTTPException(status_code=404, detail="Course not found")
    if repository.get_enrollment(db, user.id, course_id) is None:
        repository.enroll(db, user.id, course_id)
    return get_course(db, course_id, user)