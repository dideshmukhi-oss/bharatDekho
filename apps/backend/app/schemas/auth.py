from sqlmodel import SQLModel


class  RegisterRequest(SQLModel):
    username: str
    email: str
    password: str
    
class LoginRequest(SQLModel):
    email: str
    password: str
    

class VerifyOtp(SQLModel):
    email : str
    otp :str
    

class TokenResponse(SQLModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    
class ResendOtp(SQLModel):
    email  : str