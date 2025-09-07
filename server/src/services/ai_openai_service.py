import os
from typing import List, Optional, Dict, Any
from src.services.interfaces.ai_service import InterfaceAIService, AIMessage, AIResponse

class OpenAIService(InterfaceAIService):
    """OpenAI service implementation - requires openai package"""
    
    def __init__(self, model_name: str = "gpt-3.5-turbo", api_key: Optional[str] = None):
        self.model_name = model_name
        self.api_key = api_key or os.environ.get("OPENAI_API_KEY")
        
        if not self.api_key:
            raise ValueError("OPENAI_API_KEY environment variable or api_key parameter is required")
        
        try:
            import openai
            self.client = openai.OpenAI(api_key=self.api_key)
        except ImportError:
            raise ImportError("openai package is required for OpenAI service. Install with: pip install openai")
    
    def send_message(self, message: str, conversation_history: List[AIMessage] = None) -> AIResponse:
        """Send a message to OpenAI"""
        try:
            messages = self._build_messages(message, conversation_history)
            
            response = self.client.chat.completions.create(
                model=self.model_name,
                messages=messages
            )
            
            return AIResponse(
                content=response.choices[0].message.content,
                model=self.model_name,
                usage={
                    "prompt_tokens": response.usage.prompt_tokens,
                    "completion_tokens": response.usage.completion_tokens,
                    "total_tokens": response.usage.total_tokens
                } if response.usage else None,
                metadata={"provider": "openai"}
            )
        except Exception as e:
            raise Exception(f"OpenAI request failed: {str(e)}")
    
    def send_message_with_prompt(self, message: str, system_prompt: str, conversation_history: List[AIMessage] = None) -> AIResponse:
        """Send a message with custom system prompt to OpenAI"""
        try:
            messages = [{"role": "system", "content": system_prompt}]
            
            if conversation_history:
                for msg in conversation_history:
                    messages.append({"role": msg.role, "content": msg.content})
            
            messages.append({"role": "user", "content": message})
            
            response = self.client.chat.completions.create(
                model=self.model_name,
                messages=messages
            )
            
            return AIResponse(
                content=response.choices[0].message.content,
                model=self.model_name,
                usage={
                    "prompt_tokens": response.usage.prompt_tokens,
                    "completion_tokens": response.usage.completion_tokens,
                    "total_tokens": response.usage.total_tokens
                } if response.usage else None,
                metadata={"provider": "openai", "system_prompt": system_prompt}
            )
        except Exception as e:
            raise Exception(f"OpenAI request with prompt failed: {str(e)}")
    
    def get_model_name(self) -> str:
        """Get the model name"""
        return self.model_name
    
    def is_available(self) -> bool:
        """Check if OpenAI service is available"""
        try:
            # Simple test request
            response = self.client.chat.completions.create(
                model=self.model_name,
                messages=[{"role": "user", "content": "test"}],
                max_tokens=1
            )
            return True
        except:
            return False
    
    def _build_messages(self, message: str, conversation_history: List[AIMessage] = None) -> List[Dict[str, str]]:
        """Build messages list for OpenAI API"""
        messages = []
        
        # Add conversation history
        if conversation_history:
            for msg in conversation_history:
                messages.append({"role": msg.role, "content": msg.content})
        
        # Add current message
        messages.append({"role": "user", "content": message})
        
        return messages
