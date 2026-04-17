from app.repository.feed_repo import FeedRepository

class FeedService:

    def __init__(self):
        self.repo = FeedRepository()

    def get_feed(self, session, user, limit, offset):
        return self.repo.get_feed(session, user.id, limit, offset)