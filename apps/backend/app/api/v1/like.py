from fastapi import APIRouter, Depends
from sqlmodel import Session
from app.db.deps import get_session
from app.api.deps import get_current_user
from app.services.like_service import LikeService

router = APIRouter(prefix="/like", tags=["like"])
like_service = LikeService()  # Initialize the LikeService

@router.post("/{post_id}")
def like_post(
    post_id: int,
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    return like_service.toggle_like(session, user, post_id)