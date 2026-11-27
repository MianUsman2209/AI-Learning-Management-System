from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.progress import Enrollment
from app.models.user import User


def update_profile(db: Session, user: User, full_name: str) -> User:
    user.full_name = full_name.strip()
    db.commit()
    db.refresh(user)
    return user


def get_enrollments(db: Session, user_id: int) -> list[Enrollment]:
    return list(db.scalars(select(Enrollment).where(Enrollment.user_id == user_id)).all())