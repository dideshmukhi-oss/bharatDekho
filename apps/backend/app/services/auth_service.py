# from datetime import datetime, timedelta,timezone
# from app.core.security import hash_password, verify_password, create_access_token, create_refresh_token
# from app.models.user_models import User
# from app.models.token import RefreshToken
# from app.core.config import settings
# from app.repository.user_repo import UserRepository
# from app.repository.token_repo import TokenRepo
# from fastapi import HTTPException, status
# from jose import jwt


# class AuthService:
     
     
#     def __init__(self):
#         self.user_repo = UserRepository()
#         self.token_repo = TokenRepo()
        
#     def register_user(self, session, data): 
#         existing_user = self.user_repo.get_by_email(session, data.email)
#         if existing_user:
#             raise HTTPException(status_code=400, detail="Email already registered")
        
#         password_hash = hash_password(data.password)
#         print("Hashed Password:", password_hash)  # Debugging line
#         user = User(
#             email=data.email,
#             username=data.username, 
#             hashed_password=password_hash
#         )
#         print("User created:", user)  # Debugging line
#         return self.user_repo.create(session, user)
    
#     def login_user(self,session,data):
#         user = self.user_repo.get_by_email(session,data.email)
#         if not user:
#             raise HTTPException(status_code=400, detail="Invalid email or password")
#         if not verify_password(data.password, user.hashed_password):
#             raise HTTPException(status_code=400, detail="Invalid email or password")
         
#         access_token = create_access_token({"user_id": user.id,"email" : user.email})
#         refresh_token = create_refresh_token({"user_id":user.id})
        
#         token = RefreshToken(
#             user_id=user.id,
#             token=refresh_token,
#             expires_at=datetime.now(timezone.utc) + timedelta(days = 7)
#         )
        
#         self.token_repo.create(session, token)
        
#         return {"access_token": access_token, "refresh_token": refresh_token}
    
    
from datetime import datetime, timedelta,timezone
from app.core.security import hash_password, verify_password, create_access_token, create_refresh_token
from app.models.user_models import User
from app.models.token import RefreshToken
from app.core.config import settings
from app.repository.user_repo import UserRepository
from app.repository.token_repo import TokenRepo
from fastapi import HTTPException, status
from jose import jwt

import random

def generate_otp(length=6):
    return ''.join(str(random.randint(0, 9)) for _ in range(length))

class AuthService:
     
     
    def __init__(self):
        self.user_repo = UserRepository()
        self.token_repo = TokenRepo()
        
    def register_user(self, session, data): 
        existing_user = self.user_repo.get_by_email(session, data.email)
        if existing_user:
            raise HTTPException(status_code=400, detail="Email already registered")
        
        password_hash = hash_password(data.password)
        print("Hashed Password:", password_hash)  # Debugging line
        user = User(
            email=data.email,
            username=data.username, 
            hashed_password=password_hash,
            otp= generate_otp()
        )
        print("User created:", user)  # Debugging line
        return self.user_repo.create(session, user)
    
    def login_user(self,session,data):
        user = self.user_repo.get_by_email(session,data.email)
        if not user:
            raise HTTPException(status_code=400, detail="Invalid email or password")
        if not verify_password(data.password, user.hashed_password):
            raise HTTPException(status_code=400, detail="Invalid email or password")
         
        access_token = create_access_token({"user_id": user.id,"email" : user.email})
        refresh_token = create_refresh_token({"user_id":user.id})
        
        token = RefreshToken(
            user_id=user.id,
            token=refresh_token,
            expires_at=datetime.now(timezone.utc) + timedelta(days = 7)
        )
        
        self.token_repo.create(session, token)
        
        return {"access_token": access_token, "refresh_token": refresh_token}
    
    
    # def get_user(self,session,access_token):
    #     user = self.user_repo.get_by_email()

    def send_otp(self,session,email):
        user = self.user_repo.get_by_email(session, email)
        if not user:
            raise HTTPException(status_code=404,detail="User Not Found")
        
        user.otp = generate_otp()
        
        session.add(user)
        session.commit()
        session.refresh(user)
        return user

    def verify_otp(self,session,data):
        print("data from vp : " , data)
        existing_user = self.user_repo.get_by_email(session, data.email)
        print("Existing user :  ", existing_user)
        if not existing_user:
            raise HTTPException(status_code=400, detail="Invalid email ")
        if existing_user.otp != data.otp :
            raise HTTPException(status_code=403, detail="Otp dosent match ")
        
        existing_user.otp = None
        existing_user.is_verified = True
        print("Existing User",existing_user)
        
        session.add(existing_user)
        session.commit()
        session.refresh(existing_user)
        return existing_user

    def get_user(self,session,email):
        user  = self.user_repo.get_by_email(session,email)
        if not user:
            raise HTTPException(status_code=400, detail="user doesnot exists ")
        return user

    
    def refresh_access_token(self, session, refresh_token: str):

        try:
            decoded_token = jwt.decode(
                refresh_token,
                settings.JWT_SECRET_KEY,
                algorithms=[settings.ALGORITHM]
            )
        except:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid refresh token"
            )

        user_id = decoded_token.get("user_id")

        if not user_id:
            raise HTTPException(401, "Invalid token payload")

        # ✅ Get token from DB using TOKEN STRING (NOT user_id)
        token_record = self.token_repo.get(session, refresh_token)

        if not token_record:
            raise HTTPException(401, "Token not found")

        if token_record.is_revoked:
            raise HTTPException(401, "Token revoked")

        # ✅ Check expiry
        # if token_record.expires_at < datetime.now(timezone.utc):
        #     raise HTTPException(401, "Token expired")

        # ✅ Create new access token
        new_access_token = create_access_token({
            "user_id": token_record.user_id,
            "email" :token_record.email
        })

        # 🔥 revoke old token
        token_record.is_revoked = True
        session.add(token_record)

        # 🔥 create new refresh token
        new_refresh = create_refresh_token({"user_id": token_record.user_id})

        new_token = RefreshToken(
            user_id=token_record.user_id,
            token=new_refresh,
            expires_at=datetime.now(timezone.utc) + timedelta(days=7)
        )

        self.token_repo.create(session, new_token)

        session.commit()

        return {
            "access_token": new_access_token,
            "refresh_token": new_refresh
        }