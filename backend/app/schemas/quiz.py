from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict


class QuizQuestion(BaseModel):
    id: int
    prompt: str
    options: list[str]


class QuizRead(BaseModel):
    id: int
    course_id: int
    title: str
    questions: list[QuizQuestion]

    model_config = ConfigDict(from_attributes=True)


class QuizSubmission(BaseModel):
    answers: dict[str, int]


class QuizResult(BaseModel):
    score: int
    total: int
    percent: int
    correct_answers: dict[str, int]


class QuizAttemptRead(BaseModel):
    id: int
    quiz_id: int
    score: int
    total: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)