from pydantic import BaseModel


class TextToSpeechRequest(BaseModel):
    text: str


class SpeechToTextResponse(BaseModel):
    transcript: str