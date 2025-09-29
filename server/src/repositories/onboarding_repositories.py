from sqlalchemy.orm import Session
from src.models.onboarding_model import Onboarding

class OnboardingRepository:
    def __init__(self, db: Session):
        self.db = db

    def save(self, onboarding: Onboarding) -> Onboarding:
        self.db.add(onboarding)
        self.db.commit()
        self.db.refresh(onboarding)
        return onboardings