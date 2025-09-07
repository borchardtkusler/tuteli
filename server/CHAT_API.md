# Chat API Documentation

## Overview
The Chat API provides endpoints for managing chat conversations and sending messages to AI services. The system supports multiple AI providers and can be easily configured to switch between them.

## Base URL
All chat endpoints are prefixed with `/api/chat`

## Authentication
Currently, no authentication is required. User identification is done through URL parameters.

## Endpoints

### 1. Get User Chats
**GET** `/api/chat/users/{user_id}/chats`

Retrieve all chats for a specific user.

**Parameters:**
- `user_id` (path, integer): The ID of the user

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "room_id": null,
      "title": "My Chat",
      "created_at": "2025-01-01T00:00:00",
      "updated_at": "2025-01-01T00:00:00",
      "message_count": 5
    }
  ]
}
```

### 2. Create Chat
**POST** `/api/chat/users/{user_id}/chats`

Create a new chat for a user.

**Parameters:**
- `user_id` (path, integer): The ID of the user

**Request Body:**
```json
{
  "title": "Optional chat title",
  "room_id": 1  // Optional room association
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": 1,
    "room_id": 1,
    "title": "My New Chat",
    "created_at": "2025-01-01T00:00:00",
    "updated_at": "2025-01-01T00:00:00",
    "message_count": 0
  }
}
```

### 3. Get Chat by ID
**GET** `/api/chat/{chat_id}`

Retrieve a specific chat by its ID.

**Parameters:**
- `chat_id` (path, integer): The ID of the chat

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": 1,
    "room_id": null,
    "title": "My Chat",
    "created_at": "2025-01-01T00:00:00",
    "updated_at": "2025-01-01T00:00:00",
    "message_count": 5
  }
}
```

### 4. Delete Chat
**DELETE** `/api/chat/{chat_id}`

Delete a chat and all its messages.

**Parameters:**
- `chat_id` (path, integer): The ID of the chat

**Response:**
```json
{
  "success": true,
  "message": "Chat deleted successfully"
}
```

### 5. Get Chat Messages
**GET** `/api/chat/{chat_id}/messages`

Retrieve all messages for a specific chat.

**Parameters:**
- `chat_id` (path, integer): The ID of the chat
- `limit` (query, integer, optional): Maximum number of messages to return

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "chat_id": 1,
      "role": "user",
      "content": "Hello, AI!",
      "ai_model": null,
      "ai_provider": null,
      "tokens_used": null,
      "created_at": "2025-01-01T00:00:00"
    },
    {
      "id": 2,
      "chat_id": 1,
      "role": "assistant",
      "content": "Hello! How can I help you today?",
      "ai_model": "gemini-2.5-flash",
      "ai_provider": "gemini",
      "tokens_used": 25,
      "created_at": "2025-01-01T00:00:01"
    }
  ]
}
```

### 6. Send Message
**POST** `/api/chat/{chat_id}/messages`

Send a message to the AI and receive a response.

**Parameters:**
- `chat_id` (path, integer): The ID of the chat

**Request Body:**
```json
{
  "message": "Hello, AI! How are you?",
  "ai_provider": "gemini"  // Optional: "gemini" or "openai"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "ai_message": {
      "id": 2,
      "chat_id": 1,
      "role": "assistant",
      "content": "Hello! I'm doing well, thank you for asking. How can I assist you today?",
      "ai_model": "gemini-2.5-flash",
      "ai_provider": "gemini",
      "tokens_used": 35,
      "created_at": "2025-01-01T00:00:01"
    },
    "chat_id": 1
  }
}
```

### 7. Send Message with Custom Prompt
**POST** `/api/chat/{chat_id}/messages/prompt`

Send a message with a custom system prompt to the AI.

**Parameters:**
- `chat_id` (path, integer): The ID of the chat

**Request Body:**
```json
{
  "message": "Explain quantum physics",
  "system_prompt": "You are a physics professor. Explain complex topics in simple terms suitable for beginners.",
  "ai_provider": "gemini"  // Optional
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "ai_message": {
      "id": 2,
      "chat_id": 1,
      "role": "assistant",
      "content": "Quantum physics is the study of very tiny particles...",
      "ai_model": "gemini-2.5-flash",
      "ai_provider": "gemini",
      "tokens_used": 150,
      "created_at": "2025-01-01T00:00:01"
    },
    "chat_id": 1
  }
}
```

## Error Responses

All endpoints return error responses in the following format:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

Common HTTP status codes:
- `400`: Bad Request (missing required fields)
- `404`: Not Found (chat not found)
- `500`: Internal Server Error (AI service issues, database errors)

## AI Provider Configuration

The system supports multiple AI providers. You can:

1. Set a default provider via environment variable: `AI_PROVIDER=gemini`
2. Override the provider per request using the `ai_provider` field
3. Switch providers easily by updating environment variables

Currently supported providers:
- **Gemini**: Google's Gemini AI (default)
- **OpenAI**: OpenAI's GPT models (requires `openai` package)

## Environment Variables

Required environment variables:
```
GEMINI_API_KEY=your_gemini_api_key
AI_PROVIDER=gemini
GEMINI_MODEL=gemini-2.5-flash

# Optional (for OpenAI support)
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-3.5-turbo

# Chat settings
MAX_CONVERSATION_HISTORY=20
MAX_MESSAGE_LENGTH=4000
```
