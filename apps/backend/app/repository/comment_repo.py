from sqlmodel import select
from app.models.user_models import Comment



class CommentRepository:

    def create(self, session, comment):
        session.add(comment)
        session.commit()
        session.refresh(comment)
        return comment

    def get_by_post(self, session, post_id):
        return session.exec(
            select(Comment).where(Comment.post_id == post_id)
        ).all()