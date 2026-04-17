from sqlmodel import SQLModel
from typing import Optional

class CommentCreate(SQLModel):
    post_id : int
    parent_id : Optional[int]
    content : str