from abc import ABC, abstractmethod

class InterfaceFlashcardController(ABC):
    @abstractmethod
    def create_flashcards(self):
        """Create new flashcards."""
        pass