from flask import Blueprint, request, jsonify
from server.src.services.quiz_service import QuizGenerationError
from server.src.controllers.interfaces.quiz_controller import InterfaceQuizController
from server.src.services.interfaces.quiz_service import InterfaceQuizService
import json

class QuizController(InterfaceQuizController):
    def __init__(self, quiz_service: InterfaceQuizService):
        self.quiz_service = quiz_service
        self.blueprint = Blueprint('quiz', __name__, url_prefix='/api/quiz')
        self._register_routes()

    def _register_routes(self):
        """Register all routes for the quiz controller."""
        self.blueprint.add_url_rule('/create', methods=['POST'], view_func=self.create_quiz)

    def create_quiz(self):
        """Call the service layer to create a new quiz."""
        try:
            data = request.get_json()
            if not data:
                return jsonify({'success': False, 'error': 'JSON data not provided'}), 400

            user_id = data.get('user_id')
            chat_history = data.get('chat_history')

            if not user_id or not chat_history:
                return jsonify({'success': False, 'error': 'user_id and chat_history are required'}), 400

            quiz_string_response = self.quiz_service.request_quiz(
                user_id=user_id,
                chat_history=chat_history
            )

            try:
                quiz_dict = json.loads(quiz_string_response)
                return jsonify({'success': True, 'data': quiz_dict}), 201
            except json.JSONDecodeError:
                return jsonify({'success': False, 'error': 'AI returned an invalid JSON format'}), 500

            pass
        except QuizGenerationError as e:
            return jsonify({
                'success': False,
                'error': str(e)
            }), 500
        except Exception as e:
            return jsonify({'success': False, 'error': f'An unexpected error occurred: {str(e)}'}), 500
