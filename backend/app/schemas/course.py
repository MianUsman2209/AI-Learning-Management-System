from pydantic import BaseModel, ConfigDict, Field


class CourseRead(BaseModel):
    id: int
    slug: str
    title: str
    description: str
    category: str
    level: str
    image_url: str
    duration_hours: int
    lesson_count: int = 0
    lesson_titles: list[str] = Field(default_factory=list)
    quiz_ids: list[int] = Field(default_factory=list)
    enrolled: bool = False
    progress_percent: int = 0

    model_config = ConfigDict(from_attributes=True)