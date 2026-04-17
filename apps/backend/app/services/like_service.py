from app.repository.like_repo import LikeRepository
from fastapi import HTTPException
from app.models.user_models import Like, Post

class LikeService:
    def __init__(self):
        self.repo = LikeRepository()

    def toggle_like(self, session, user, post_id):

        post = session.get(Post, post_id)
        if not post:
            raise HTTPException(404, "Post not found")

        existing = self.repo.get(session, user.id, post_id)

        if existing:
            # unlike
            self.repo.delete(session, existing)
            post.like_count -= 1
            session.add(post)
            session.commit()
            return {"message": "Unliked"}

        # like
        like = Like(user_id=user.id, post_id=post_id)
        self.repo.create(session, like)

        post.like_count += 1
        session.add(post)
        session.commit()

        return {"message": "Liked"}