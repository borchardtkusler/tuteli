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
    
    
    def create_chat(self, user_id: int):
        """Create a new chat."""
        try:
            data = request.get_json() or {}
            title = data.get('title')
            room_id = data.get('room_id')
            
            chat = self.chat_service.create_chat(user_id, title, room_id)
            return jsonify({
                'success': True,
                'data': chat.to_dict()
            }), 201
        except Exception as e:
            return jsonify({
                'success': False,
                'error': str(e)
            }), 500
    
    def send_message(self, chat_id: int):
        """Send a message to AI."""
        try:
            data = request.get_json()
            if not data or 'message' not in data:
                return jsonify({
                    'success': False,
                    'error': 'Message is required'
                }), 400
            
            message = data['message']
            ai_provider = data.get('ai_provider')
            
            # Check if chat exists
            chat = self.chat_service.get_chat_by_id(chat_id)
            if not chat:
                return jsonify({
                    'success': False,
                    'error': 'Chat not found'
                }), 404
            
            ai_message = self.chat_service.send_message(chat_id, message, ai_provider)
            
            return jsonify({
                'success': True,
                'data': {
                    'ai_message': ai_message.to_dict(),
                    'chat_id': chat_id
                }
            }), 200
        except Exception as e:
            return jsonify({
                'success': False,
                'error': str(e)
            }), 500