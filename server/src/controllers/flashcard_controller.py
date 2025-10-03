from flask import Blueprint, request, jsonify
from server.src.services.flashcard_service import FlashcardGenerationError
from server.src.controllers.interfaces.flashcard_controller import InterfaceFlashcardController
from server.src.services.interfaces.flashcard_service import InterfaceFlashcardService
import json

class FlashcardController(InterfaceFlashcardController):
    def __init__(self, flashcard_service: InterfaceFlashcardService):
        self.flashcard_service = flashcard_service
        self.blueprint = Blueprint('flashcards', __name__, url_prefix='/api/flashcards')
        self._register_routes()

    def _register_routes(self):
        """Register all routes for the flashcard controller."""
        self.blueprint.add_url_rule('/create', methods=['POST'], view_func=self.create_flashcards)

    def create_flashcards(self):
        """Call the service layer to create new flashcards."""
        try:
            data = request.get_json()
            if not data:
                return jsonify({'success': False, 'error': 'JSON data not provided'}), 400

            user_id = data.get('user_id')
            chat_history = data.get('chat_history')

            if not user_id or not chat_history:
                return jsonify({'success': False, 'error': 'user_id and chat_history are required'}), 400

            flashcards_string_response = self.flashcard_service.request_flashcards(
                user_id=user_id,
                chat_history=chat_history
            )

            try:
                # The AI should return a JSON string, which we parse into a dictionary
                flashcards_dict = json.loads(flashcards_string_response)
                return jsonify({'success': True, 'data': flashcards_dict}), 201
            except json.JSONDecodeError:
                return jsonify({'success': False, 'error': 'AI returned an invalid JSON format'}), 500

        except FlashcardGenerationError as e:
            return jsonify({
                'success': False,
                'error': str(e)
            }), 500
        except Exception as e:
            return jsonify({'success': False, 'error': f'An unexpected error occurred: {str(e)}'}), 500