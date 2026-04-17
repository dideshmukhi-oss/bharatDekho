from sqlmodel import select
from app.models.user_models import Post, Follow

class FeedRepository:

    def get_feed(self, session, user_id, limit=10, offset=0):

        subquery = select(Follow.following_id).where(
            Follow.follower_id == user_id
        )
        feed  = session.exec(
                select(Post)
                .where(Post.user_id.in_(subquery))
                .order_by(Post.created_at.desc())
                .offset(offset)
                .limit(limit)
            ).all()
        
        print("feeds : " ,feed)
        
        return feed
        