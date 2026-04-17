from sqlmodel import  Session , select
from app.models.token import RefreshToken

class TokenRepo :
    
    
    def create(self, session : Session, token :RefreshToken) :
        session.add(token)
        session.commit()
        session.refresh(token)
        return token    
    
    def get(self, session, token: str):
        return session.exec(
            select(RefreshToken).where(RefreshToken.token == token)
        ).first()