from pydantic import BaseModel
from typing import Optional


class SessionCreate(BaseModel):
    topic: str


class SessionResponse(BaseModel):
    session_id: str
    topic: str
    status: str
    current_step: Optional[int] = 0