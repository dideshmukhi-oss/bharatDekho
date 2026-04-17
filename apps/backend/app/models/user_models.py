from sqlmodel import SQLModel, Field ,Relationship
from typing import Optional, List
from datetime import datetime,timezone



#.................... USER MODELS ..........................#

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(index=True, unique=True)
    email: str = Field(unique=True)
    hashed_password: str

    bio: Optional[str] = None
    profile_picture: Optional[str] = None

    is_active: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    
    otp: Optional[str] =None
    is_verified : bool = False
    
    follower_count: int = 0
    following_count: int = 0
    post_count: int = 0

    # Relationships
    posts: List["Post"] = Relationship(back_populates="user")
    comments: List["Comment"] = Relationship(back_populates="user")
    
    followers: List["Follow"] = Relationship(
    sa_relationship_kwargs={"foreign_keys": "[Follow.following_id]"}
    )

    following: List["Follow"] = Relationship(
        sa_relationship_kwargs={"foreign_keys": "[Follow.follower_id]"}
    )

    likes: List["Like"] = Relationship()
    
    
class Post(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")

    caption: Optional[str] = None
    media_url: str

    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    # Relationships
    user: Optional[User] = Relationship(back_populates="posts")
    comments: List["Comment"] = Relationship(back_populates="post")
    likes: List["Like"] = Relationship(back_populates="post")
    
    like_count: int = 0
    comment_count: int = 0



class Comment(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    user_id: int = Field(foreign_key="user.id")
    post_id: int = Field(foreign_key="post.id")

    parent_id: Optional[int] = Field(default=None, foreign_key="comment.id")  # ⭐ key for nesting

    content: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    reply_count: int = 0
    # Relationships
    user: Optional[User] = Relationship(back_populates="comments")
    post: Optional[Post] = Relationship(back_populates="comments")

    # Self-referencing relationship
    parent: Optional["Comment"] = Relationship(
        back_populates="replies",
        sa_relationship_kwargs={"remote_side": "Comment.id"}
    )

    replies: List["Comment"] = Relationship(back_populates="parent")



class Like(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    user_id: int = Field(foreign_key="user.id")
    post_id: int = Field(foreign_key="post.id")

    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    # Relationships    
    user: Optional["User"] = Relationship()
    post: Optional["Post"] = Relationship(back_populates="likes")



class Follow(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    follower_id: int = Field(foreign_key="user.id")
    following_id: int = Field(foreign_key="user.id")

    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    
    
    follower: Optional["User"] = Relationship(
        sa_relationship_kwargs={"foreign_keys": "[Follow.follower_id]"}
    )
    following: Optional["User"] = Relationship(
        sa_relationship_kwargs={"foreign_keys": "[Follow.following_id]"}
    )
    
    
class Message(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    sender_id: int = Field(foreign_key="user.id")
    receiver_id: int = Field(foreign_key="user.id")

    content: Optional[str] = None
    media_url: Optional[str] = None

    created_at: datetime = Field(default_factory=datetime.now(timezone.utc))


    sender: Optional["User"] = Relationship(
        sa_relationship_kwargs={"foreign_keys": "[Message.sender_id]"}
    )
    receiver: Optional["User"] = Relationship(
        sa_relationship_kwargs={"foreign_keys": "[Message.receiver_id]"}
    )

class Story(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    user_id: int = Field(foreign_key="user.id")

    media_url: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))