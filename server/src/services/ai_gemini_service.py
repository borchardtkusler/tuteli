import os
from src.utils.prompt.gemini import summarize_prompt
from typing import List, Optional, Dict, Any
from google import genai
from google.genai import types
from src.services.interfaces.ai_service import InterfaceAIService, AIMessage, AIResponse

class GeminiAIService(InterfaceAIService):
    """Gemini AI service implementation"""
    
    def __init__(self, model_name: str = "gemini-2.5-flash"):
        if model_name == "gemini":
            model_name = "gemini-2.5-flash"
        self.model_name = model_name
        self.api_key = os.environ.get("GEMINI_API_KEY")
        
        if not self.api_key:
            raise ValueError("GEMINI_API_KEY environment variable or api_key parameter is required")
        
        self.client = genai.Client(api_key=self.api_key)

    def create_chat(self, message: str, support_type: str = "summarize") -> AIResponse:
        """Create a new chat with Gemini AI"""
        # try:
        if support_type == "summarize":
            message = summarize_prompt.prompt_create_chat(message)
            print("Prompt for summarize:", message)
        
        response = self.client.models.generate_content(
            model=self.model_name,
            contents=message
        )
        
        response_text = response.text if hasattr(response, 'text') else str(response)
        
        return AIResponse(
            content=response_text,
            model=self.model_name,
            usage=self._extract_usage(response),
            metadata={"provider": "gemini"}
        )
        # except Exception as e:
        #     raise Exception(f"Gemini AI request failed: {str(e)}")

    def request_quiz(self, chat_history: str) -> AIResponse:
        response = self.client.models.generate_content(
            model=self.model_name,
            contents=chat_history
        )

        response_text = response.text if hasattr(response, 'text') else str(response)
        print(response_text)

        return AIResponse(
            content=response_text,
            model=self.model_name,
            usage=self._extract_usage(response),
            metadata={"provider": "gemini"}
        )

    def send_message(self, message: str, context: str = None):
        """Send a message to Gemini AI"""
        try:
            contents = self._build_contents(message, conversation_history, system_prompt)
            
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