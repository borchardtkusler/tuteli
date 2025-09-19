from abc import ABC, abstractmethod
from typing import List, Optional

class InterfaceChatController(ABC):
    @abstractmethod
    def create_chat(self):
        """Create a new chat."""
        pass
    
    @abstractmethod
    def send_message(self):
        """Send a message to AI."""
        pass
