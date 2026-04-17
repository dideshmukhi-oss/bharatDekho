from app.models.user_models import Follow
from sqlmodel import select

class FollowRepository:

    def follow(self, session, follower_id, following_id):
        follow = Follow(
            follower_id=follower_id,
            following_id=following_id
        )
        session.add(follow)
        session.commit()
        return follow

    def unfollow(self, session, follower_id, following_id):
        follow = session.exec(
            select(Follow).where(
                Follow.follower_id == follower_id,
                Follow.following_id == following_id
            )
        ).first()

        if follow:
            session.delete(follow)
            session.commit()