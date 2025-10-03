from server.src.services.ai_factory import AIServiceFactory
from server.src.prompts.prompt_flashcards import generate_flashcards_prompt
from server.src.services.interfaces.flashcard_service import InterfaceFlashcardService

class FlashcardGenerationError(Exception):
    """Custom exception for errors during flashcard generation."""
    pass

class FlashcardService(InterfaceFlashcardService):
    def request_flashcards(self, user_id: str, chat_history: list[str], ai_provider: str = "gemini") -> str:
        """Request flashcard structure from AI."""
        try:
            # Initialize AI service
            ai_service = AIServiceFactory.get_service(ai_provider)
            if not ai_service:
                raise ValueError(f"AI provider '{ai_provider}' is not supported.")

            # The first message in history is the subject, the rest is the content
            subject = chat_history[0]
            last_messages = " ".join(chat_history[1:])

            # Generate the prompt for flashcards
            prompt = generate_flashcards_prompt(subject, last_messages)

            # Request flashcards from the AI service (assuming a generic request method)
            ai_response = ai_service.request_completion(prompt) # Using a more generic method name

            return ai_response.content
        except Exception as e:
            raise FlashcardGenerationError(f"Failed to request flashcards: {str(e)}") from e