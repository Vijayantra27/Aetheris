from fastapi import APIRouter

router = APIRouter(
    prefix="/memory",
    tags=["Memory"]
)


@router.get("/")
def memory():

    return {
        "message": "Memory API coming soon."
    }