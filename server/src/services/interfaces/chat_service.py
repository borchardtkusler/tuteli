from abc import ABC, abstractmethod
from typing import List, Optional
from src.models.chat_model import Chat, Message

class InterfaceChatService(ABC):
    @abstractmethod
    def get_chat_by_id(self, chat_id: int) -> Optional[Chat]:
        """Retrieve a chat by its ID."""
        pass

    @abstractmethod
    def get_user_chats(self, user_id: int) -> List[Chat]:
        """Retrieve all chats for a user."""
        pass

    @abstractmethod
    def create_chat(self, user_id: int, title: str = None, room_id: int = None) -> Chat:
        """Create a new chat."""
        pass

    @abstractmethod
    def delete_chat(self, chat_id: int) -> bool:
        """Delete a chat by its ID."""
        pass
    
    @abstractmethod
    def send_message(self, chat_id: int, user_message: str, ai_provider: str = None) -> Message:
        """Send a message to AI and save both user and AI messages."""
        pass
    
    @abstractmethod
    def send_message_with_prompt(self, chat_id: int, user_message: str, system_prompt: str, ai_provider: str = None) -> Message:
        """Send a message with custom prompt to AI and save messages."""
        pass
    
    @abstractmethod
    def get_chat_messages(self, chat_id: int, limit: int = None) -> List[Message]:
        """Get messages for a chat."""
        pass
    
    @abstractmethod
    def add_message(self, chat_id: int, role: str, content: str, ai_model: str = None, ai_provider: str = None, tokens_used: int = None) -> Message:
        """Add a message to a chat."""
        pass