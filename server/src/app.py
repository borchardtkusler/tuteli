import os
from src.utils.config.config import DevConfig, ProdConfig
from flask import Flask
from flask_cors import CORS
from src.repositories.building_repository import BuildingRepository
from src.repositories.room_repository import RoomRepository
from src.repositories.user_repository import UserRepository
from src.repositories.chat_repository import ChatRepository
from src.services.building_service import BuildingService
from src.services.room_service import RoomService
from src.services.user_service import UserService
from src.services.chat_service import ChatService
from src.controllers.building_controller import BuildingController
from src.controllers.room_controller import RoomController
from src.controllers.user_controller import UserController
from src.controllers.chat_controller import ChatController
from src.models.building_model import Building
from src.models.room_model import Room
from src.models.user_model import User
from src.models.chat_model import Chat, Message
from src.utils.shared.db.base import Base, db

app = Flask(__name__)

# Enable CORS for all routes
CORS(app, resources={
    r"/*": {
        "origins": "*",
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})

if os.getenv("FLASK_ENV") == "development":
    app.config.from_object(DevConfig)
else:
    app.config.from_object(ProdConfig)
 
db.init_app(app)

with app.app_context():
    # Create tables if they don't exist
    db.create_all()
    # Inject repositories using the current db.session
    app.chat_repository = ChatRepository(db.session)
    # Inject services using the repositories
    app.chat_service = ChatService(app.chat_repository)
    # Inject controllers using the services
    app.chat_controller = ChatController(app.chat_service)
    app.user_controller = UserController(app.user_service)

# Register routes for building, room, user, and chat controllers
app.register_blueprint(app.chat_controller.blueprint)

@app.route('/')
def health_check():
    return {'message': 'Alive!'}, 200