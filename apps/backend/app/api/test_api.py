from fastapi import APIRouter
from app.core.config import settings

router = APIRouter()

@router.get("/me")
def read_users_me():
    return {
        "user_id": "the current user",
        "test_env" : settings.TEST_URL
        }
    