from abc import ABC, abstractmethod
from typing import Dict, Any, Optional, List
from dataclasses import dataclass, asdict

@dataclass
class AIMessage:
    """Represents a message in the conversation"""
    role: str  # 'user', 'assistant', 'system'
    content: str
    timestamp: Optional[str] = None
    
    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

@dataclass
class AIResponse:
    """Represents the response from AI service"""
    content: str
    model: str
    usage: Optional[Dict[str, Any]] = None
    metadata: Optional[Dict[str, Any]] = None
    
    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

class InterfaceAIService(ABC):
    """Abstract interface for AI services"""
    
    @abstractmethod
    def send_message(self, message: str, conversation_history: List[AIMessage] = None, system_prompt: str = None) -> AIResponse:
        """
        Send a message to the AI and get a response
        
        Args:
            message: The user message to send
            conversation_history: Previous messages in the conversation
            system_prompt: Optional system prompt to use
            
        Returns:
            AIResponse object containing the AI's response
        """
        pass

    @abstractmethod
    def request_quiz(self, prompt: str) -> AIResponse:
        """
        Requests a quiz structure from the AI using a formatted prompt.

        Args:
            prompt (str): The complete and formatted prompt to be sent to the AI.
        Returns:
            AIResponse: An object containing the AI's response, expected to be a quiz.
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
