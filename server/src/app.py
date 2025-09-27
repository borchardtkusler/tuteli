import os
from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from src.utils.config.config import DevConfig, ProdConfig
from src.repositories.building_repository import BuildingRepository
from src.repositories.room_repository import RoomRepository
from src.repositories.user_repository import UserRepository
from src.repositories.onboarding_repository import OnboardingRepository  
from src.services.building_service import BuildingService
from src.services.room_service import RoomService
from src.services.user_service import UserService
from src.services.onboarding_service import OnboardingService            
from src.controllers.building_controller import BuildingController
from src.controllers.room_controller import RoomController
from src.controllers.user_controller import UserController
from src.controllers.onboarding_controller import OnboardingController   
from src.models.building_model import Building
from src.models.room_model import Room
from src.models.user_model import User
from src.models.onboarding_model import Onboarding                       
from src.utils.shared.db.base import db

load_dotenv()

app = Flask(__name__)
CORS(app, resources={
    r"/*": {
        "origins": "*",
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})

env = os.getenv("FLASK_ENV", "development")
if env == "development":
    app.config.from_object(DevConfig)
else:
    app.config.from_object(ProdConfig)

app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
    "DATABASE_URL",
    app.config.get("SQLALCHEMY_DATABASE_URI", "sqlite:///dev.db")
)
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

with app.app_context():
    db.create_all()

    app.building_repository = BuildingRepository(db.session)
    app.room_repository = RoomRepository(db.session)
    app.user_repository = UserRepository(db.session)
    app.onboarding_repository = OnboardingRepository(db.session)          
    app.building_service = BuildingService(app.building_repository)
    app.room_service = RoomService(app.room_repository)
    app.user_service = UserService(app.user_repository)
    app.onboarding_service = OnboardingService(app.onboarding_repository) 
    app.building_controller = BuildingController(app.building_service)
    app.room_controller = RoomController(app.room_service)
    app.user_controller = UserController(app.user_service)
    app.onboarding_controller = OnboardingController(app.onboarding_service) 
app.register_blueprint(app.building_controller.blueprint)
app.register_blueprint(app.room_controller.blueprint)
app.register_blueprint(app.user_controller.blueprint)
app.register_blueprint(app.onboarding_controller.blueprint) 

@app.route('/')
def health_check():
    return {'message': 'Alive!'}, 200