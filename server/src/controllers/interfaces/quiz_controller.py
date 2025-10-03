from abc import ABC, abstractmethod
from typing import List, Optional


class InterfaceQuizController(ABC):
    @abstractmethod
    def create_quiz(self):
        """Create a new quiz."""
        pass