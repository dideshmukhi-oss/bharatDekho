from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session
from app.db.deps import get_session
from app.api.deps import get_current_user
from app.services.post_service import PostService
from app.repository.post_repo import PostRepository
from app.models.user_models import  User
from app.schemas.post import PostCreate
from app.services.follow_service import FollowService
    
post_service = PostService()  # Initialize the PostServic
router = APIRouter(prefix="/posts")

@router.post("/")
def create_post(
    data: PostCreate,
    session: Session =Depends(get_session),
    user :User = Depends(get_current_user)
    ):    
    return post_service.create_post(session, user, data)


