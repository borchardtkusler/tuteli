import os

class AIConfig:
    """Configuration for AI services"""
    
    # Default AI provider to use
    DEFAULT_AI_PROVIDER = os.environ.get("AI_PROVIDER", "gemini")
    
    # Gemini configuration
    GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
    GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash")
    
    # OpenAI configuration
    OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")
    OPENAI_MODEL = os.environ.get("OPENAI_MODEL", "gpt-3.5-turbo")
    
    # Default prompts
    DEFAULT_SYSTEM_PROMPT = """You are a helpful AI assistant. Provide clear, concise, and accurate responses to user questions."""
    
    # Conversation settings
    MAX_CONVERSATION_HISTORY = int(os.environ.get("MAX_CONVERSATION_HISTORY", "20"))
    MAX_MESSAGE_LENGTH = int(os.environ.get("MAX_MESSAGE_LENGTH", "4000"))
    
    @classmethod
    def get_provider_config(cls, provider: str = None) -> dict:
        """Get configuration for a specific AI provider"""
        provider = provider or cls.DEFAULT_AI_PROVIDER
        
        configs = {
            "gemini": {
                "api_key": cls.GEMINI_API_KEY,
                "model": cls.GEMINI_MODEL
            },
            "openai": {
                "api_key": cls.OPENAI_API_KEY,
                "model": cls.OPENAI_MODEL
            }
        }
        
        return configs.get(provider.lower(), {})
