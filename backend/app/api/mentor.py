from fastapi import APIRouter

router = APIRouter(
    prefix="/mentor",
    tags=["Mentor"]
)


@router.get("/")
def mentor():

    return {
        "message": "Mentor API coming soon."
    }