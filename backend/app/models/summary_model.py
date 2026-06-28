from pydantic import BaseModel
from typing import List


class SummaryResponse(BaseModel):
    topic: str
    key_points: List[str]
    next_topic: str