import os
from src.utils.config.config import DevConfig, ProdConfig
from flask import Flask
from flask_cors import CORS
from src.services.chat_service import ChatService
from src.controllers.chat_controller import ChatController
from src.utils.shared.db.base import db 

app = Flask(__name__)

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
    db.create_all()  
    app.chat_service = ChatService()
    app.chat_controller = ChatController(app.chat_service)

app.register_blueprint(app.chat_controller.blueprint)

@app.route('/')
def health_check():
    return {'message': 'Alive!'}, 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)