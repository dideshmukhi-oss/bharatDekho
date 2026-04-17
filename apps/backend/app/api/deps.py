from fastapi import Depends,HTTPException,Request
from jose import jwt
from sqlmodel import Session
from app.db.deps import get_session
from app.models import user_models
from app.core.config import settings

def get_current_user(
    request : Request,
    session : Session =Depends(get_session)) :
    
    token = request.cookies.get("access_token")
    
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, settings.JWT_SECRET_KEY, algorithms=[settings.ALGORITHM])
        user_id: int = payload.get("user_id")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")   
    except :
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user = session.get(user_models.User, user_id)
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return user


