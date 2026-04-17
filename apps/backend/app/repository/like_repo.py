from app.models.user_models import Follow,Like
from sqlmodel import select


class LikeRepository:

    def get(self, session, user_id, post_id):
        return session.exec(
            select(Like).where(
                Like.user_id == user_id,
                Like.post_id == post_id
            )
        ).first()

    def create(self, session, like):
        session.add(like)
        session.commit()
        return like

    def delete(self, session, like):
        session.delete(like)
        session.commit()