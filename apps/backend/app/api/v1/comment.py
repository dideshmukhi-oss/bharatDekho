from fastapi import APIRouter, Depends
from sqlmodel import Session

from app.api.deps import get_current_user
from app.core.database import get_session
from app.schemas.comment import CommentCreate
from app.repository.comment_repo import CommentRepository
from app.services.comment_service import CommentService

router = APIRouter(prefix="/comment", tags=["auth"])
comment_service = CommentService()  # Initialize the CommentService
commeny_repo = CommentRepository()  # Initialize the CommentRepository

def build_tree(comments):
    m = {c.id: c for c in comments}
    root = []

    for c in comments:
        if c.parent_id:
            parent = m.get(c.parent_id)
            if parent:
                if not hasattr(parent, "replies"):
                    parent.replies = []
                parent.replies.append(c)
        else:
            root.append(c)

    return root

@router.post("/")
def create_comment(
    data: CommentCreate,
    session: Session = Depends(get_session),
    user = Depends(get_current_user)
):
    return comment_service.create_comment(session, user, data)


@router.get("/{post_id}")
def get_comments(post_id: int, session: Session = Depends(get_session)):
    comments = commeny_repo.get_by_post(session, post_id)
    
    response = build_tree(comments)
    return response