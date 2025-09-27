from sqlalchemy.orm import Session
from src.models.onboarding_model import Onboarding
from src.repositories.onboarding_repository import OnboardingRepository
from src.dtos.onboarding_dto import OnboardingCreateDTO

class OnboardingService:
    def __init__(self, db: Session):
        self.repo = OnboardingRepository(db)

    def create_onboarding(self, dto: OnboardingCreateDTO) -> Onboarding:
        onboarding = Onboarding(
            name=dto.name,
            age=dto.age,
            neurodivergences=dto.neurodivergences,
            learning_style=dto.learning_style,
        )
        return self.repo.save(onboarding)
