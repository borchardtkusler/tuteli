from flask import Blueprint, request, jsonify
from src.controllers.interfaces.chat_controller import InterfaceChatController
from src.services.interfaces.chat_service import InterfaceChatService

class ChatController(InterfaceChatController):
    def __init__(self, chat_service: InterfaceChatService):
        self.chat_service = chat_service
        self.blueprint = Blueprint('chat', __name__, url_prefix='/api/chat')
        self._register_routes()
    
    def _register_routes(self):
        """Register all routes for the chat controller."""
        self.blueprint.add_url_rule('/users/<int:user_id>/chats', methods=['POST'], view_func=self.create_chat)
        self.blueprint.add_url_rule('/<int:chat_id>/messages', methods=['POST'], view_func=self.send_message)
    
    
    def create_chat(self, message: str, ai_provider: str = "gemini"):
        """Call the service layer to create a new chat."""
        try:
            chat = self.chat_service.create_chat(message, ai_provider)
            return jsonify({
                'success': True,
                'data': chat.to_dict()
            }), 201
        except Exception as e:
            return jsonify({
                'success': False,
                'error': str(e)
            }), 500

    def send_message(self, message: str, ai_provider: str = "gemini", context: str = None):
        """Call the service layer to send a message including context."""
        try:
            response_message = self.chat_service.send_message(message, ai_provider, context)
            return jsonify({
                'success': True,
                'data': response_message.to_dict()
            }), 200
        except Exception as e:
            return jsonify({
                'success': False,
                'error': str(e)
            }), 500