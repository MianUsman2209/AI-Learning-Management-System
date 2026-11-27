from sqlalchemy.orm import Session

from app.models.user import User
from app.modules.students.repository import update_profile
from app.schemas.user import UserUpdate


def update_student(db: Session, user: User, payload: UserUpdate) -> User:
    return update_profile(db, user, payload.full_name)