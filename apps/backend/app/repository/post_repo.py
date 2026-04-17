from sqlmodel import Session, select
from app.models.user_models import Post

class PostRepository:
    
    def create(self,session,post):
        session.add(post)
        session.commit()
        session.refresh(post)
        return post
    
    
    def get_by_user(self, session : Session, user_id : int ):
        return session.exec(
            select(Post).where(Post.user_id == user_id)
        ).all()