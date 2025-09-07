from abc import ABC, abstractmethod
from typing import List, Optional
from src.models.chat_model import Chat, Message

class InterfaceChatController(ABC):
    @abstractmethod
    def create_chat(self, user_id: int, title: str = None, room_id: int = None):
        """Create a new chat."""
        pass
    
    @abstractmethod
    def send_message(self, chat_id: int, message: str, ai_provider: str = None):
        """Send a message to AI."""
        pass