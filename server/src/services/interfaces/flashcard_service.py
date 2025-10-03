from abc import ABC, abstractmethod

class InterfaceFlashcardService(ABC):
    @abstractmethod
    def request_flashcards(self, user_id: str, chat_history: list[str]) -> str:
        """Request flashcard structure from AI."""
        pass