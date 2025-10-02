from typing import List, Optional
from src.services.interfaces.chat_service import InterfaceChatService
from src.services.ai_factory import AIServiceFactory

class ChatService(InterfaceChatService):
    def create_chat(self, files: List[dict] = [], ai_provider: str = "gemini"):
        """Send the files to the desired AI provider. It's important to use this to create a Chat, 
        because it initializes the chat with the proper Prompt.

        NOTE: This method currently does not create a chat in the repository.
        """
        # Initialize AI service
        ai_service = AIServiceFactory.get_service(ai_provider)
        if not ai_service:
            raise ValueError(f"AI provider '{ai_provider}' is not supported.")
        
        # Send the initial files to the AI to get a response
        ai_response = ai_service.create_chat(files, support_type="summarize")
        
        return ai_response

    
    def send_message(self, message: str, ai_provider: str = "gemini", context: List[str] = None):
        """
        Send a message to AI and save both user and AI messages.
        """
        
        ai_service = AIServiceFactory.get_service(ai_provider)
        if not ai_service:
            raise ValueError(f"AI provider '{ai_provider}' is not supported.")

        # Send user message to AI
        ai_response = ai_service.send_message(message, context=context)

        return ai_response