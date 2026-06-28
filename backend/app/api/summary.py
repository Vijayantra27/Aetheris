from fastapi import APIRouter

router = APIRouter(
    prefix="/summary",
    tags=["Summary"]
)


@router.get("/")
def summary():

    return {
        "message": "Summary API coming soon."
    }