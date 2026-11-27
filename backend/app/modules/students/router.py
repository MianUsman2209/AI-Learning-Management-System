from fastapi import APIRouter

from app.core.dependencies import CurrentUser, DatabaseSession
from app.modules.students.service import update_student
from app.schemas.user import UserRead, UserUpdate

router = APIRouter(prefix="/students", tags=["students"])


@router.patch("/me", response_model=UserRead)
def update_me(payload: UserUpdate, db: DatabaseSession, user: CurrentUser) -> UserRead:
    return UserRead.model_validate(update_student(db, user, payload))