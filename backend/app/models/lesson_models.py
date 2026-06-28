from pydantic import BaseModel, Field
from typing import List


class LessonRequest(BaseModel):
    topic: str = Field(..., min_length=2, max_length=200)


class LessonResponse(BaseModel):
    topic: str
    lesson: List[str]