from abc import ABC, abstractmethod
from typing import List, Optional
from src.models.chat_model import Chat, Message

class InterfaceChatRepository(ABC):
    @abstractmethod
    def get_by_id(self, chat_id: int) -> Optional[Chat]:
        """Retrieve a chat by its ID."""
        pass

    @abstractmethod
    def get_user_chats(self, user_id: int) -> List[Chat]:
        """Retrieve all chats for a user."""
        pass

    @abstractmethod
    def create(self, chat_data: dict) -> Chat:
        """Create a new chat."""
        pass

    @abstractmethod
    def delete(self, chat_id: int) -> bool:
        """Delete a chat by its ID."""
        pass
    
    @abstractmethod
    def get_chat_messages(self, chat_id: int, limit: int = None) -> List[Message]:
        """Get messages for a chat."""
        pass
    
    @abstractmethod
    def add_message(self, message_data: dict) -> Message:
        """Add a message to a chat."""
        pass
