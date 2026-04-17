from app.models.user_models import Post
from app.repository.post_repo import PostRepository

class PostService:

    def __init__(self):
        self.repo = PostRepository()

    def create_post(self, session, user, data):
        post = Post(
            user_id=user.id,
            caption=data.caption,
            media_url=data.media_url
        )
        return self.repo.create(session, post)