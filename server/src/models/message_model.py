from src.utils.shared.db.base import Base
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime

class Message(Base):
    __tablename__ = 'messages'

    id = Column(Integer, primary_key=True, autoincrement=True)
    chat_id = Column(Integer, ForeignKey('chats.id'), nullable=False)
    content = Column(Text, nullable=False)
    ai_model = Column(String(100), nullable=True)  # Which AI model was used
    ai_provider = Column(String(50), nullable=True)  # Which AI provider was used
    tokens_used = Column(Integer, nullable=True)  # Token usage for this message
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationship to chat
    chat = relationship("Chat", back_populates="messages")

    def to_dict(self):
        return {
            'id': self.id,
            'chat_id': self.chat_id,
            'role': self.role,
            'content': self.content,
            'ai_model': self.ai_model,
            'ai_provider': self.ai_provider,
            'tokens_used': self.tokens_used,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }