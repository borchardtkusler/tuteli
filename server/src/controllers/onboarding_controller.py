from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from src.dtos.onboarding_dto import OnboardingCreateDTO, OnboardingResponseDTO
from src.services.onboarding_service import OnboardingService
from src.utils.config import get_db

router = APIRouter()

@router.post("/onboarding", response_model=dict, status_code=201)
def create_onboarding(dto: OnboardingCreateDTO, db: Session = Depends(get_db)):
    try:
        service = OnboardingService(db)
        onboarding = service.create_onboarding(dto)
        return {
            "message": "Onboarding salvo com sucesso",
            "user": OnboardingResponseDTO(
                id=onboarding.id,
                name=onboarding.name,
                age=onboarding.age,
                neurodivergences=onboarding.neurodivergences,
                learning_style=onboarding.learning_style,
            ).dict()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
