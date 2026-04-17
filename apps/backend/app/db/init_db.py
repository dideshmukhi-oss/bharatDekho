from sqlmodel import  SQLModel
from app.db.sessions import engine


def init_db():
    SQLModel.metadata.create_all(engine)
    