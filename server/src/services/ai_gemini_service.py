import os
from typing import List, Optional, Dict, Any
from google import genai
from google.genai import types
from src.services.interfaces.ai_service import InterfaceAIService, AIMessage, AIResponse

class GeminiAIService(InterfaceAIService):
    """Gemini AI service implementation"""
    
    def __init__(self, model_name: str = "gemini-2.5-flash", api_key: Optional[str] = None):
        self.model_name = model_name
        self.api_key = api_key or os.environ.get("GEMINI_API_KEY")
        
        if not self.api_key:
            raise ValueError("GEMINI_API_KEY environment variable or api_key parameter is required")
        
        self.client = genai.Client(api_key=self.api_key)
    
    def send_message(self, message: str, conversation_history: List[AIMessage] = None) -> AIResponse:
        """Send a message to Gemini AI"""
        try:
            contents = self._build_contents(message, conversation_history)
            
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=contents
            )
            
            response_text = response.text if hasattr(response, 'text') else str(response)
            
            return AIResponse(
                content=response_text,
                model=self.model_name,
                usage=self._extract_usage(response),
                metadata={"provider": "gemini"}
            )
        except Exception as e:
            raise Exception(f"Gemini AI request failed: {str(e)}")
    
    def send_message_with_prompt(self, message: str, system_prompt: str, conversation_history: List[AIMessage] = None) -> AIResponse:
        """Send a message with custom system prompt to Gemini AI"""
        try:
            # Add system prompt as the first message
            messages = [AIMessage(role="system", content=system_prompt)]
            if conversation_history:
                messages.extend(conversation_history)
            messages.append(AIMessage(role="user", content=message))
            
            contents = self._build_contents_from_messages(messages)
            
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=contents
            )
            
            response_text = response.text if hasattr(response, 'text') else str(response)
            
            return AIResponse(
                content=response_text,
                model=self.model_name,
                usage=self._extract_usage(response),
                metadata={"provider": "gemini", "system_prompt": system_prompt}
            )
        except Exception as e:
            raise Exception(f"Gemini AI request with prompt failed: {str(e)}")
    
    def get_model_name(self) -> str:
        """Get the model name"""
        return self.model_name
    
    def is_available(self) -> bool:
        """Check if Gemini service is available"""
        try:
            # Simple test request
            test_response = self.client.models.generate_content(
                model=self.model_name,
                contents=[types.Content(role="user", parts=[types.Part.from_text("test")])]
            )
            return True
        except:
            return False
    
    def _build_contents(self, message: str, conversation_history: List[AIMessage] = None) -> List[types.Content]:
        """Build contents list for Gemini API"""
        contents = []
        
        # Add conversation history
        if conversation_history:
            for msg in conversation_history:
                role = "user" if msg.role in ["user", "system"] else "model"
                contents.append(
                    types.Content(
                        role=role,
                        parts=[types.Part.from_text(msg.content)]
                    )
                )
        
        # Add current message
        contents.append(
            types.Content(
                role="user",
                parts=[types.Part.from_text(message)]
            )
        )
        
        return contents
    
    def _build_contents_from_messages(self, messages: List[AIMessage]) -> List[types.Content]:
        """Build contents from AIMessage list"""
        contents = []
        
        for msg in messages:
            role = "user" if msg.role in ["user", "system"] else "model"
            contents.append(
                types.Content(
                    role=role,
                    parts=[types.Part.from_text(msg.content)]
                )
            )
        
        return contents
    
    def _extract_usage(self, response) -> Optional[Dict[str, Any]]:
        """Extract usage information from response"""
        try:
            if hasattr(response, 'usage_metadata'):
                return {
                    "prompt_tokens": getattr(response.usage_metadata, 'prompt_token_count', None),
                    "completion_tokens": getattr(response.usage_metadata, 'candidates_token_count', None),
                    "total_tokens": getattr(response.usage_metadata, 'total_token_count', None)
                }
        except:
            pass
        return None
