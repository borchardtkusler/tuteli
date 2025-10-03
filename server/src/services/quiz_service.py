from server.src.services.ai_factory import AIServiceFactory
from server.src.prompts.prompt_quiz import generate_quiz_prompt
from server.src.services.interfaces.quiz_service import InterfaceQuizService

class QuizGenerationError(Exception):
    pass

class QuizService(InterfaceQuizService):
    def request_quiz(self, user_id: str, chat_history: list[str], ai_provider: str = "gemini") -> str:
        """Request quiz structure from AI."""
        try:
            # Initialize AI service
            ai_service = AIServiceFactory.get_service(ai_provider)
            if not ai_service:
                raise ValueError(f"AI provider '{ai_provider}' is not supported.")
        
            # Send the initial message to the AI to get a response
            last_messages = " ".join(chat_history[1:])
            prompt = generate_quiz_prompt(chat_history[0], last_messages)
            ai_response = ai_service.request_quiz(prompt)
        
            return ai_response.content
        except Exception as e:
            raise QuizGenerationError(f"Failed to request quiz: {str(e)}") from e