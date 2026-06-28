from pydantic import BaseModel
from typing import List


class LearningMemory(BaseModel):
    topic: str
    completed_lessons: List[str]
    weak_topics: List[str]