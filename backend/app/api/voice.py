from fastapi import APIRouter, UploadFile, File, HTTPException

router = APIRouter(
    prefix="/voice",
    tags=["Voice"]
)


@router.get("/")
async def voice_status():
    """
    Check if the Voice API is running.
    """
    return {
        "status": "success",
        "message": "Voice API is running."
    }


@router.post("/speech-to-text")
async def speech_to_text(audio: UploadFile = File(...)):
    """
    Convert uploaded audio into text.
    (Implementation will be added later.)
    """

    if not audio.filename:
        raise HTTPException(
            status_code=400,
            detail="No audio file uploaded."
        )

    return {
        "status": "success",
        "filename": audio.filename,
        "message": "Speech-to-Text endpoint is ready.",
        "transcript": ""
    }


@router.post("/text-to-speech")
async def text_to_speech(text: str):
    """
    Convert text into speech.
    (Implementation will be added later.)
    """

    if not text.strip():
        raise HTTPException(
            status_code=400,
            detail="Text cannot be empty."
        )

    return {
        "status": "success",
        "message": "Text-to-Speech endpoint is ready.",
        "text": text
    }


@router.post("/conversation")
async def conversation():
    """
    Voice conversation endpoint.
    Will handle real-time AI mentor conversations.
    """

    return {
        "status": "success",
        "message": "Voice conversation endpoint coming soon."
    }


@router.post("/interrupt")
async def interrupt():
    """
    Triggered when a student clicks
    'I Have a Doubt'.
    """

    return {
        "status": "success",
        "message": "Lesson paused successfully."
    }


@router.post("/resume")
async def resume():
    """
    Resume the lesson after the doubt
    has been resolved.
    """

    return {
        "status": "success",
        "message": "Lesson resumed successfully."
    }