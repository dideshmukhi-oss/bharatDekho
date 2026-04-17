from app.repository.follow_repo import FollowRepository


class FollowService:

    def __init__(self):
        self.repo = FollowRepository()

    def follow(self, session, user, target_user_id):
        return self.repo.follow(session, user.id, target_user_id)

    def unfollow(self, session, user, target_user_id):
        return self.repo.unfollow(session, user.id, target_user_id)