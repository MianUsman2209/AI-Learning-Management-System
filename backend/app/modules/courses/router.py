from fastapi import APIRouter, Depends, Query

from app.core.dependencies import (
    CurrentUser,
    DatabaseSession,
    get_optional_current_user,
)
from app.models.user import User
from app.modules.courses import service
from app.schemas.course import CourseRead

router = APIRouter(prefix="/courses", tags=["courses"])


@router.get("", response_model=list[CourseRead])
def list_courses(
    db: DatabaseSession,
    user: User | None = Depends(get_optional_current_user),
    category: str | None = Query(default=None, max_length=80),
) -> list[CourseRead]:
    return service.list_courses(db, user, category)


@router.get("/{course_id}", response_model=CourseRead)
def get_course(
    course_id: int,
    db: DatabaseSession,
    user: User | None = Depends(get_optional_current_user),
) -> CourseRead:
    return service.get_course(db, course_id, user)


@router.post("/{course_id}/enroll", response_model=CourseRead, status_code=200)
def enroll(course_id: int, db: DatabaseSession, user: CurrentUser) -> CourseRead:
    return service.enroll(db, course_id, user)