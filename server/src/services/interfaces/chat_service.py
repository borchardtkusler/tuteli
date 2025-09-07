from abc import ABC, abstractmethod
from typing import List, Optional
from src.models.chat_model import Chat, Message

class InterfaceChatService(ABC):
    @abstractmethod
    def create_chat(self, message: str, ai_provider: str = "gemini"):
        """Create a new chat."""
        pass
    
    @abstractmethod
    def send_message(self, message: str, ai_provider: str = "gemini", context: str = None):
        """Send a message to AI and save both user and AI messages."""
        pass