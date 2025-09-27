from sqlalchemy import Column, String, Integer
from sqlalchemy.ext.declarative import declarative_base
import uuid

Base = declarative_base()

class Onboarding(Base):
    __tablename__ = "onboardings"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    age = Column(Integer, nullable=False)
    neurodivergences = Column(String, nullable=False)
    learning_style = Column(String, nullable=False)
