from pydantic import BaseModel


class MentorResponse(BaseModel):
    mentor_name: str
    subject: str
    status: str