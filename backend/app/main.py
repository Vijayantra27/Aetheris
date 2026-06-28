from fastapi import FastAPI

from app.api.lesson import router as lesson_router

app = FastAPI(
    title="AI Mentor Classroom API",
    description="Backend API for AI Mentor Classroom",
    version="1.0.0",
)

app.include_router(lesson_router)


@app.get("/")
def home():
    return {
        "status": "success",
        "message": "AI Mentor Backend Running 🚀"
    }