
from fastapi import APIRouter, Depends
from sqlmodel import Session

from app.api.deps import get_current_user
from app.core.database import get_session
from app.services.feed_service import FeedService

router = APIRouter(prefix="/feed", tags=["auth"])
feed_service = FeedService()  # Initialize the FeedService


@router.get("/")
def get_feed(
    limit: int = 10,
    offset: int = 0,
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):  
    return feed_service.get_feed(session, user, limit, offset)

