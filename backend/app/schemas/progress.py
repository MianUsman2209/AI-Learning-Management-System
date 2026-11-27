from pydantic import BaseModel

from app.schemas.course import CourseRead


class ProgressSummary(BaseModel):
    enrolled_courses: int
    completed_lessons: int
    total_lessons: int
    average_quiz_score: int
    overall_progress: int
    courses: list[CourseRead]