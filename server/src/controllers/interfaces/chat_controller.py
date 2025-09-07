from abc import ABC, abstractmethod
from typing import List, Optional

class InterfaceChatController(ABC):
    @abstractmethod
    def create_chat(self, message: str, ai_provider: str = "gemini"):
        """Create a new chat."""
        pass
    
    @abstractmethod
    def send_message(self, message: str, ai_provider: str = "gemini", context: str = None):
        """Send a message to AI."""
        pass