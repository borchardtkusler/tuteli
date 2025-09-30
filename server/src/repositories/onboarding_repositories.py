from server.src.models.onboarding_model import Onboarding
from server.src.database import db

def save_onboarding(data):
    obj = Onboarding(
        name=data["name"],
        age=data["age"],
        neurodivergences=data["neurodivergences"],
        learning_style=data["learning_style"]
    )
    db.session.add(obj)
    db.session.commit()
    return obj