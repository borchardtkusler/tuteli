from typing import List, Optional
from src.services.interfaces.chat_service import InterfaceChatService
from src.repositories.interfaces.chat_repository import InterfaceChatRepository
from src.models.chat_model import Chat, Message
from src.services.ai_factory import AIServiceFactory
from src.services.interfaces.ai_service import AIMessage

class ChatService(InterfaceChatService):
    def __init__(self, chat_repository: InterfaceChatRepository):
        self.chat_repository = chat_repository
    
    def get_chat_by_id(self, chat_id: int) -> Optional[Chat]:
        """Retrieve a chat by its ID."""
        return self.chat_repository.get_by_id(chat_id)
    
    def get_user_chats(self, user_id: int) -> List[Chat]:
        """Retrieve all chats for a user."""
        return self.chat_repository.get_user_chats(user_id)
    
    def create_chat(self, user_id: int, title: str = None, room_id: int = None) -> Chat:
        """Create a new chat."""
        chat_data = {
            'user_id': user_id,
            'title': title or f"Chat {user_id}",
            'room_id': room_id
        }
        return self.chat_repository.create(chat_data)
    
    def delete_chat(self, chat_id: int) -> bool:
        """Delete a chat by its ID."""
        return self.chat_repository.delete(chat_id)
    
    def send_message(self, chat_id: int, user_message: str, ai_provider: str = None) -> Message:
        """Send a message to AI and save both user and AI messages."""
        # First, save the user message
        user_msg = self.add_message(chat_id, "user", user_message)
        
        # Get conversation history
        conversation_history = self._get_conversation_history(chat_id, limit=20)
        
        # Send to AI
        ai_service = AIServiceFactory.create_ai_service(provider=ai_provider)
        ai_response = ai_service.send_message(user_message, conversation_history)
        
        # Save AI response
        ai_msg = self.add_message(
            chat_id=chat_id,
            role="assistant",
            content=ai_response.content,
            ai_model=ai_response.model,
            ai_provider=ai_response.metadata.get("provider") if ai_response.metadata else None,
            tokens_used=ai_response.usage.get("total_tokens") if ai_response.usage else None
        )
        
        return ai_msg
    
    def send_message_with_prompt(self, chat_id: int, user_message: str, system_prompt: str, ai_provider: str = None) -> Message:
        """Send a message with custom prompt to AI and save messages."""
        # First, save the user message
        user_msg = self.add_message(chat_id, "user", user_message)
        
        # Get conversation history
        conversation_history = self._get_conversation_history(chat_id, limit=20)
        
        # Send to AI with prompt
        ai_service = AIServiceFactory.create_ai_service(provider=ai_provider)
        ai_response = ai_service.send_message_with_prompt(user_message, system_prompt, conversation_history)
        
        # Save AI response
        ai_msg = self.add_message(
            chat_id=chat_id,
            role="assistant",
            content=ai_response.content,
            ai_model=ai_response.model,
            ai_provider=ai_response.metadata.get("provider") if ai_response.metadata else None,
            tokens_used=ai_response.usage.get("total_tokens") if ai_response.usage else None
        )
        
        return ai_msg
    
    def get_chat_messages(self, chat_id: int, limit: int = None) -> List[Message]:
        """Get messages for a chat."""
        return self.chat_repository.get_chat_messages(chat_id, limit)
    
    def add_message(self, chat_id: int, role: str, content: str, ai_model: str = None, ai_provider: str = None, tokens_used: int = None) -> Message:
        """Add a message to a chat."""
        message_data = {
            'chat_id': chat_id,
            'role': role,
            'content': content,
            'ai_model': ai_model,
            'ai_provider': ai_provider,
            'tokens_used': tokens_used
        }
        return self.chat_repository.add_message(message_data)
    
    def _get_conversation_history(self, chat_id: int, limit: int = 20) -> List[AIMessage]:
        """Get conversation history as AIMessage objects."""
        messages = self.get_chat_messages(chat_id, limit)
        # Skip the last message as it's the current user message we just added
        history_messages = messages[:-1] if messages else []
        
        return [
            AIMessage(
                role=msg.role,
                content=msg.content,
                timestamp=msg.created_at.isoformat() if msg.created_at else None
            )
            for msg in history_messages
        ]
