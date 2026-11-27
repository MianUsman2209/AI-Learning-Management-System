from pydantic import BaseModel, ConfigDict


class LessonRead(BaseModel):
    id: int
    course_id: int
    title: str
    content: str
    video_url: str
    position: int
    completed: bool = False

    model_config = ConfigDict(from_attributes=True)