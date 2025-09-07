from typing import List, Optional
from sqlalchemy.orm import Session
from src.repositories.interfaces.chat_repository import InterfaceChatRepository
from src.models.chat_model import Chat, Message

class ChatRepository(InterfaceChatRepository):
    def __init__(self, session: Session):
        self.session = session
    
    def get_by_id(self, chat_id: int) -> Optional[Chat]:
        """Retrieve a chat by its ID."""
        return self.session.query(Chat).filter(Chat.id == chat_id).first()
    
    def get_user_chats(self, user_id: int) -> List[Chat]:
        """Retrieve all chats for a user."""
        return self.session.query(Chat).filter(Chat.user_id == user_id).order_by(Chat.updated_at.desc()).all()
    
    def create(self, chat_data: dict) -> Chat:
        """Create a new chat."""
        chat = Chat(**chat_data)
        self.session.add(chat)
        self.session.commit()
        self.session.refresh(chat)
        return chat
    
    def delete(self, chat_id: int) -> bool:
        """Delete a chat by its ID."""
        chat = self.get_by_id(chat_id)
        if chat:
            self.session.delete(chat)
            self.session.commit()
            return True
        return False
    
    def get_chat_messages(self, chat_id: int, limit: int = None) -> List[Message]:
        """Get messages for a chat."""
        query = self.session.query(Message).filter(Message.chat_id == chat_id).order_by(Message.created_at.asc())
        
        if limit:
            # Get the most recent messages up to the limit
            query = query.limit(limit)
        
        return query.all()
    
    def add_message(self, message_data: dict) -> Message:
        """Add a message to a chat."""
        message = Message(**message_data)
        self.session.add(message)
        self.session.commit()
        self.session.refresh(message)
        return message
