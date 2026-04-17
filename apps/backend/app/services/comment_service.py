from app.repository.comment_repo import CommentRepository
from app.models.user_models import Comment,Post
from fastapi import HTTPException

class CommentService:

    def __init__(self):
        self.repo = CommentRepository()

    def create_comment(self, session, user, data):

        post = session.get(Post, data.post_id)
        if not post:
            raise HTTPException(404, "Post not found")

        comment = Comment(
            user_id=user.id,
            post_id=data.post_id,
            parent_id=data.parent_id,
            content=data.content
        )

        self.repo.create(session, comment)

        # update count
        post.comment_count += 1
        session.add(post)
        session.commit()

        return comment