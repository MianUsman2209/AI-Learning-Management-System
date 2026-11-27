from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import create_access_token, hash_password, verify_password
from app.modules.auth import repository
from app.schemas.user import Token, UserCreate, UserRead


def register(db: Session, payload: UserCreate) -> Token:
    if repository.get_user_by_email(db, str(payload.email)):
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="An account with this email already exists")
    user = repository.create_user(db, str(payload.email), payload.full_name, hash_password(payload.password))
    return Token(access_token=create_access_token(str(user.id)), user=UserRead.model_validate(user))


def login(db: Session, email: str, password: str) -> Token:
    user = repository.get_user_by_email(db, email)
    if user is None or not verify_password(password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password")
    return Token(access_token=create_access_token(str(user.id)), user=UserRead.model_validate(user))