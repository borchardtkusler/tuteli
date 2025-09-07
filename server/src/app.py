import os
from src.utils.config.config import DevConfig, ProdConfig
from flask import Flask
from flask_cors import CORS
from src.repositories.chat_repository import ChatRepository
from src.services.chat_service import ChatService
from src.controllers.chat_controller import ChatController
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
    # # Create tables if they don't exist
    # db.create_all()
    # # Inject repositories using the current db.session
    # app.chat_repository = ChatRepository(db.session)
    # Inject services using the repositories
    app.chat_service = ChatService()
    # Inject controllers using the services
    app.chat_controller = ChatController(app.chat_service)

# Register routes for building, room, user, and chat controllers
app.register_blueprint(app.chat_controller.blueprint)

@app.route('/')
def health_check():
    return {'message': 'Alive!'}, 200