from fastapi import APIRouter, Depends
from sqlmodel import Session
from app.db.deps import get_session
from app.api.deps import get_current_user

from app.services.follow_service import FollowService


router = APIRouter(prefix="/follow", tags=["follow"])
follow_service = FollowService()  # Initialize the FollowService


@router.post("/{user_id}")
def follow_user(
    user_id: int,
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    
    if user.id == user_id:
        return {"message": "You cannot follow yourself"}
    
    response = follow_service.follow(session, user, target_user_id=user_id)
    
    if not response:
        return {"message": "error following user"}
    return {"message": "successfully followed user"}



@router.delete("/{user_id}")
def unfollow_user(
    user_id: int,
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    if user.id == user_id:
        return {"message": "You cannot unfollow yourself"}

    response = follow_service.unfollow(session, user, target_user_id=user_id)
    # if not response:
    #     return {"message": "error unfollowing user"}
    return {"message": "successfully unfollowed user"}