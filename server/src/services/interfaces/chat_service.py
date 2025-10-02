from abc import ABC, abstractmethod
from typing import List, Optional

class InterfaceChatService(ABC):
    @abstractmethod
    def create_chat(self, files: List[dict] = [], ai_provider: str = "gemini"):
        """Create a new chat."""
        pass
    
    @abstractmethod
    def send_message(self, message: str, ai_provider: str = "gemini", context: List[str] = None):
        """Send a message to AI and save both user and AI messages."""
        pass