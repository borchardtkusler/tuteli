import os
import base64
import tempfile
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

    def create_chat(self, files: List[dict] = [], support_type: str = "summarize") -> AIResponse:
        """Create a new chat with Gemini AI"""
        try:
            # Processar arquivos para extrair conteúdo
            uploaded_files = self._process_files(files)
            
            if support_type == "summarize":
                prompt_text = summarize_prompt.prompt_create_chat()
            
            # Criar parts para arquivos carregados
            file_parts = []
            for uploaded_file in uploaded_files:
                file_parts.append(types.Part.from_uri(
                    file_uri=uploaded_file.uri, 
                    mime_type=uploaded_file.mime_type
                ))
            
            # Criar conteúdo para o Gemini
            contents = [
                types.Content(
                    role="user",
                    parts=file_parts + [types.Part.from_text(text=prompt_text)]
                )
            ]
            
            response = self.client.models.generate_content(
                model=self.model_name,
                contents=contents,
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
    
    def send_message(self, message: str, context: List[str] = None):
        """Send a message to Gemini AI"""
        try:
            prompt = summarize_prompt.prompt_send_message_continuous(message, context)

            contents = [types.Part.from_text(text=prompt)]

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

    def _process_files(self, files: List[dict]) -> List[dict]:
        uploads = []
        for file in files:
            name = file["name"]
            type = file["type"]
            data = file["data"]

            blob = base64.b64decode(data)

            temp_dir = tempfile.gettempdir()
            temp_path = os.path.join(temp_dir, name)

            with open(temp_path, "wb") as f:
                f.write(blob)

            uploaded_file = self.client.files.upload(file=temp_path)
            uploads.append(uploaded_file)
        return uploads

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
    
    def request_flashcard(self, chat_history: str) -> AIResponse:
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