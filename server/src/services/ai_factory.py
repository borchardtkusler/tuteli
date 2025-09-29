import os
from typing import Optional, Dict, Any
from src.services.interfaces.ai_service import InterfaceAIService
from src.services.ai_gemini_service import GeminiAIService

class AIServiceFactory:
    """Factory class to create AI service instances"""
    
    _providers = {
        "gemini": GeminiAIService,
    }
    
    @classmethod
    def create_ai_service(cls, provider: str = None, model_name: str = None, **kwargs) -> InterfaceAIService:
        """
        Create an AI service instance
        
        Args:
            provider: AI provider name ('gemini', 'openai', etc.)
            model_name: Model name to use
            **kwargs: Additional arguments for the service
            
        Returns:
            AI service instance
        """
        # Get provider from environment if not specified
        if provider is None:
            provider = os.environ.get("AI_PROVIDER", "gemini").lower()
        
        provider = provider.lower()
        
        if provider not in cls._providers:
            available_providers = ", ".join(cls._providers.keys())
            raise ValueError(f"Provider '{provider}' not supported. Available providers: {available_providers}")
        
        # Set default model names based on provider
        if model_name is None:
            model_defaults = {
                "gemini": "gemini-2.5-flash",
                "openai": "gpt-3.5-turbo"
            }
            model_name = model_defaults.get(provider, "gemini-2.5-flash")
        
        service_class = cls._providers[provider]
        
        try:
            return service_class(model_name=model_name, **kwargs)
        except Exception as e:
            raise Exception(f"Failed to create {provider} service: {str(e)}")

    @classmethod
    def get_service(cls, provider: str = None, model_name: str = None, **kwargs) -> InterfaceAIService:
        """Backward-compatible alias for create_ai_service used by services."""
        return cls.create_ai_service(provider=provider, model_name=model_name, **kwargs)
    
    @classmethod
    def register_provider(cls, name: str, service_class):
        """Register a new AI provider"""
        cls._providers[name.lower()] = service_class
    
    @classmethod
    def get_available_providers(cls) -> list:
        """Get list of available providers"""
        return list(cls._providers.keys())

# Try to register OpenAI if available
try:
    from src.services.ai_openai_service import OpenAIService
    AIServiceFactory.register_provider("openai", OpenAIService)
except ImportError:
    # OpenAI package not available, skip registration
    pass
