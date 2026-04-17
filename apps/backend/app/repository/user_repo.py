from sqlmodel import Session, select
from app.models.user_models import User


class UserRepository:
    
    def create(self, session: Session, user: User) -> User:
        session.add(user)
        session.commit()
        session.refresh(user)
        return user
    
    def get_by_email(self, session: Session, email: str) -> User:
        statement = select(User).where(User.email == email)
        result = session.exec(statement).first()
        return result
    
    
    
    