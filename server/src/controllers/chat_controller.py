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
        self.blueprint.add_url_rule('/create', methods=['POST'], view_func=self.create_chat)
        self.blueprint.add_url_rule('/send_message', methods=['POST'], view_func=self.send_message)
    
    
    def create_chat(self):
        """Call the service layer to create a new chat."""
        try:
            data = request.get_json()
            if not data:
                return jsonify({
                    'success': False,
                    'error': 'No JSON data provided'
                }), 400
            
            message = data.get('message')
            if not message:
                return jsonify({
                    'success': False,
                    'error': 'Message is required'
                }), 400
            
            ai_provider = data.get('ai_provider', 'gemini')
            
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

    def send_message(self):
        """Call the service layer to send a message including context."""
        try:
            data = request.get_json()
            if not data:
                return jsonify({
                    'success': False,
                    'error': 'No JSON data provided'
                }), 400
            
            message = data.get('message')
            if not message:
                return jsonify({
                    'success': False,
                    'error': 'Message is required'
                }), 400
            
            ai_provider = data.get('ai_provider', 'gemini')
            context = data.get('context')
            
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