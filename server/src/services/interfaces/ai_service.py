from abc import ABC, abstractmethod
from typing import Dict, Any, Optional, List
from dataclasses import dataclass

@dataclass
class AIMessage:
    """Represents a message in the conversation"""
    role: str  # 'user', 'assistant', 'system'
    content: str
    timestamp: Optional[str] = None

@dataclass
class AIResponse:
    """Represents the response from AI service"""
    content: str
    model: str
    usage: Optional[Dict[str, Any]] = None
    metadata: Optional[Dict[str, Any]] = None

class InterfaceAIService(ABC):
    """Abstract interface for AI services"""
    
    @abstractmethod
    def send_message(self, message: str, conversation_history: List[AIMessage] = None) -> AIResponse:
        """
        Send a message to the AI and get a response
        
        Args:
            message: The user message to send
            conversation_history: Previous messages in the conversation
            
        Returns:
            AIResponse object containing the AI's response
        """
        pass
    
    @abstractmethod
    def send_message_with_prompt(self, message: str, system_prompt: str, conversation_history: List[AIMessage] = None) -> AIResponse:
        """
        Send a message with a custom system prompt
        
        Args:
            message: The user message to send
            system_prompt: Custom system prompt to use
            conversation_history: Previous messages in the conversation
            
        Returns:
            AIResponse object containing the AI's response
        """
        pass
    
    @abstractmethod
    def get_model_name(self) -> str:
        """Get the name of the AI model being used"""
        pass
    
    @abstractmethod
    def is_available(self) -> bool:
        """Check if the AI service is available"""
        pass
