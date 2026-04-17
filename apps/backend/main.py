from fastapi import FastAPI
from app.db.init_db import init_db
from contextlib import asynccontextmanager
from app.api.v1 import auth
from app.api.v1 import feed
from app.api.v1 import posts
from app.api.v1 import follow
from app.api.v1 import like
from app.api.v1 import comment
from fastapi.middleware.cors import CORSMiddleware




@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    print("⚠️ DataBase connection detected  !! ")
    yield
    
app = FastAPI(lifespan=lifespan)




app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router,prefix="/api/v1",tags=["auth"])
app.include_router(posts.router,prefix="/api/v1",tags=["posts"])
app.include_router(follow.router,prefix="/api/v1",tags=["follow"])
app.include_router(feed.router,prefix="/api/v1",tags=["feed"])
app.include_router(like.router,prefix="/api/v1",tags=["like"])
app.include_router(comment.router,prefix="/api/v1",tags=["comment"])