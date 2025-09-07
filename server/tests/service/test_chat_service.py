import pytest
from unittest.mock import Mock, MagicMock
from src.services.chat_service import ChatService
from src.models.chat_model import Chat, Message
from src.services.interfaces.ai_service import AIResponse

class TestChatService:
    
    def setup_method(self):
        """Set up test fixtures before each test method."""
        self.mock_chat_repository = Mock()
        self.chat_service = ChatService(self.mock_chat_repository)
    
    def test_create_chat(self):
        """Test creating a new chat."""
        # Arrange
        user_id = 1
        title = "Test Chat"
        room_id = 1
        expected_chat = Chat(id=1, user_id=user_id, title=title, room_id=room_id)
        self.mock_chat_repository.create.return_value = expected_chat
        
        # Act
        result = self.chat_service.create_chat(user_id, title, room_id)
        
        # Assert
        assert result == expected_chat
        self.mock_chat_repository.create.assert_called_once_with({
            'user_id': user_id,
            'title': title,
            'room_id': room_id
        })
    
    def test_get_chat_by_id(self):
        """Test retrieving a chat by ID."""
        # Arrange
        chat_id = 1
        expected_chat = Chat(id=chat_id, user_id=1, title="Test Chat")
        self.mock_chat_repository.get_by_id.return_value = expected_chat
        
        # Act
        result = self.chat_service.get_chat_by_id(chat_id)
        
        # Assert
        assert result == expected_chat
        self.mock_chat_repository.get_by_id.assert_called_once_with(chat_id)
    
    def test_get_user_chats(self):
        """Test retrieving all chats for a user."""
        # Arrange
        user_id = 1
        expected_chats = [
            Chat(id=1, user_id=user_id, title="Chat 1"),
            Chat(id=2, user_id=user_id, title="Chat 2")
        ]
        self.mock_chat_repository.get_user_chats.return_value = expected_chats
        
        # Act
        result = self.chat_service.get_user_chats(user_id)
        
        # Assert
        assert result == expected_chats
        self.mock_chat_repository.get_user_chats.assert_called_once_with(user_id)
    
    def test_delete_chat(self):
        """Test deleting a chat."""
        # Arrange
        chat_id = 1
        self.mock_chat_repository.delete.return_value = True
        
        # Act
        result = self.chat_service.delete_chat(chat_id)
        
        # Assert
        assert result is True
        self.mock_chat_repository.delete.assert_called_once_with(chat_id)
    
    def test_add_message(self):
        """Test adding a message to a chat."""
        # Arrange
        chat_id = 1
        role = "user"
        content = "Hello, AI!"
        expected_message = Message(id=1, chat_id=chat_id, role=role, content=content)
        self.mock_chat_repository.add_message.return_value = expected_message
        
        # Act
        result = self.chat_service.add_message(chat_id, role, content)
        
        # Assert
        assert result == expected_message
        self.mock_chat_repository.add_message.assert_called_once_with({
            'chat_id': chat_id,
            'role': role,
            'content': content,
            'ai_model': None,
            'ai_provider': None,
            'tokens_used': None
        })
    
    def test_get_chat_messages(self):
        """Test retrieving messages for a chat."""
        # Arrange
        chat_id = 1
        limit = 10
        expected_messages = [
            Message(id=1, chat_id=chat_id, role="user", content="Hello"),
            Message(id=2, chat_id=chat_id, role="assistant", content="Hi there!")
        ]
        self.mock_chat_repository.get_chat_messages.return_value = expected_messages
        
        # Act
        result = self.chat_service.get_chat_messages(chat_id, limit)
        
        # Assert
        assert result == expected_messages
        self.mock_chat_repository.get_chat_messages.assert_called_once_with(chat_id, limit)
