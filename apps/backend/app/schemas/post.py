from sqlmodel import SQLModel
from typing import Optional

class PostCreate(SQLModel):
    caption : Optional[str]
    media_url : str