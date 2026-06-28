from fastapi import APIRouter

router = APIRouter(
    prefix="/session",
    tags=["Session"]
)


@router.get("/")
def session():

    return {
        "message": "Session API coming soon."
    }