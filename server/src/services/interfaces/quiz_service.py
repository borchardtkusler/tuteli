from abc import ABC, abstractmethod

class InterfaceQuizService(ABC):
    @abstractmethod
    def request_quiz(self, user_id: str, chat_history: list[str]) -> str:
        """Request quiz structure from AI."""
        pass
