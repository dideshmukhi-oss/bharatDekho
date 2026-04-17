from sqlmodel import Session
from app.db.sessions import engine


def get_session():
    session = Session(engine)
    try : 
        print("  Database session created successfully ✅ !! ")
        yield session
    except Exception as e:  
        session.rollback()
        raise 
    finally:
        session.close()