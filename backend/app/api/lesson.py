from fastapi import APIRouter

from app.models.lesson_models import (
    LessonRequest,
    LessonResponse,
)

from app.services.lesson_generator import generate_lesson

router = APIRouter(
    prefix="/lesson",
    tags=["Lesson"]
)


@router.post(
    "/generate",
    response_model=LessonResponse,
)
def generate(request: LessonRequest):

    lesson = generate_lesson(request.topic)

    return LessonResponse(
        topic=request.topic,
        lesson=lesson
    )