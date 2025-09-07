# Internal Prompt Management

## Overview
Simple prompt management system for internal use in the project. No external API or database required.

## Structure
```
config/custom_prompts.json          # Custom prompts configuration
src/utils/prompts/prompt_manager.py # Core prompt management
src/services/prompt_service.py     # Service layer
```

## Usage

### 1. Basic Usage in Code
```python
from src.services.prompt_service import PromptService

prompt_service = PromptService()

# Use default assistant prompt
default_prompt = prompt_service.get_default_prompt()

# Use template with variables
tutor_prompt = prompt_service.get_formatted_prompt(
    "tutor", 
    subject="Python Programming", 
    level="beginner"
)
```

### 2. In Chat Service
```python
# Send message with prompt template
ai_response = chat_service.send_message(
    chat_id=1,
    user_message="Explain variables",
    prompt_name="tutor",
    prompt_variables={"subject": "Python", "level": "beginner"}
)
```

### 3. Via API
```bash
# Send message with prompt
curl -X POST /api/chat/1/messages \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Explain functions",
    "prompt_name": "tutor",
    "prompt_variables": {
      "subject": "Python",
      "level": "intermediate"
    }
  }'
```

## Available Default Prompts

- **default_assistant**: Basic helpful assistant
- **tutor**: Educational tutor (requires: subject, level)
- **creative_writer**: Creative writing assistant (requires: genre, tone)
- **code_reviewer**: Code review expert (requires: language)
- **business_analyst**: Business analysis (requires: industry, business_goal)

## Adding Custom Prompts

Edit `config/custom_prompts.json`:

```json
{
  "prompts": [
    {
      "name": "my_custom_prompt",
      "template": "You are a {role} expert helping with {task}.",
      "category": "general",
      "description": "Custom role-based assistant",
      "variables": ["role", "task"]
    }
  ]
}
```

## Template Variables

Use `{variable_name}` in templates. All variables must be provided when formatting.

Example:
```python
# Template: "You are a {role} in {industry}"
# Usage:
formatted = prompt_service.get_formatted_prompt(
    "my_prompt", 
    role="consultant", 
    industry="technology"
)
```

## Error Handling

The system will raise `ValueError` if:
- Prompt name not found
- Required variables missing
- Invalid template format

This keeps the prompt system simple and focused on internal use without external dependencies.
