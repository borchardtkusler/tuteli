from pydantic import BaseModel, constr, conint
from uuid import UUID

class OnboardingCreateDTO(BaseModel):
    name: constr(strip_whitespace=True, min_length=1)
    age: conint(ge=0, le=120)
    neurodivergences: constr(strip_whitespace=True, min_length=1)
    learning_style: constr(strip_whitespace=True, min_length=1)

class OnboardingResponseDTO(BaseModel):
    id: UUID
    name: str
    age: int
    neurodivergences: str
    learning_style: str