from fastapi import APIRouter,Depends,HTTPException, Request,status,Response
from sqlmodel import Session
from app.schemas.auth import RegisterRequest, LoginRequest, TokenResponse,ResendOtp
from app.core.database import get_session
from app.schemas.auth import RegisterRequest, LoginRequest,VerifyOtp
from app.services.auth_service import AuthService
from jose import jwt
from app.core.security import settings
router = APIRouter(prefix="/auth", tags=["auth"])
auth_service = AuthService()


@router.post("/register")
def register(data : RegisterRequest,session : Session = Depends(get_session)):
    print(data)
    return auth_service.register_user(session, data)

@router.post("/login")
def login(data:LoginRequest,response : Response, session: Session = Depends(get_session)):
    try:
        token_response = auth_service.login_user(session, data)
        
        
        response.set_cookie(
            key="access_token",
            value=token_response["access_token"],
            httponly=True,
            secure=True,        # ⚠️ set False in local dev if needed
            samesite="lax",
            max_age=60 * 15  
        )
        
        
        response.set_cookie(
        key="refresh_token",
        value=token_response["refresh_token"],
        httponly=True,
        secure=True,
        samesite="lax",
        max_age=60 * 60 * 24 * 7  # 7 days
    )
        return TokenResponse(**token_response)
    except HTTPException as e:
        raise HTTPException(status_code=e.status_code, detail=e.detail)
    
@router.post("/refresh")
def refresh_token(
    request: Request,
    response: Response,
    session: Session = Depends(get_session)
):
    refresh_token = request.cookies.get("refresh_token")

    if not refresh_token:
        raise HTTPException(400, "Refresh token missing")

    tokens = auth_service.refresh_access_token(session, refresh_token)

    # set new access token
    response.set_cookie(
        key="access_token",
        value=tokens["access_token"],
        httponly=True,
        secure=True,
        samesite="lax",
        max_age=60 * 15
    )

    # 🔥 if rotation enabled
    if "refresh_token" in tokens:
        response.set_cookie(
            key="refresh_token",
            value=tokens["refresh_token"],
            httponly=True,
            secure=True,
            samesite="lax",
            max_age=60 * 60 * 24 * 7
        )

    return {"message": "Token refreshed"}


@router.post("/verify_otp")
def verify(
    data : VerifyOtp,
    session : Session =Depends(get_session)
):  
    response = auth_service.verify_otp(session,data)
    return response


@router.post("/send_otp") 
def send_otp(
    data: ResendOtp,
    session : Session = Depends(get_session)
):
    response = auth_service.send_otp(session,email = data.email)
    return response


@router.get("/me/")
def get_by_email(
    request: Request,
    session: Session = Depends(get_session)
) : 
    refresh_token = request.cookies.get("access_token")
    if not refresh_token:
        raise HTTPException(400, "access token missing")

    
    try:
        decoded_token = jwt.decode(
            refresh_token,
            settings.JWT_SECRET_KEY,
            algorithms=[settings.ALGORITHM]
        )
        email = decoded_token.get("email")
        user = auth_service.get_user(session,email=email)
        
        return user
    except:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token"
        )


    
@router.post("/logout")
def logout(response : Response):
    response.delete_cookie(key="access_token")
    response.delete_cookie(key="refresh_token")
    return {"message": "Logged out successfully"}