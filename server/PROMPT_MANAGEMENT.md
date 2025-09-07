# Prompt Management System Documentation

## Overview
The Prompt Management System provides a flexible, organized way to store, manage, and use AI prompts in your application. It supports template variables, categorization, and both file-based and database storage options.

## Architecture

### 🏗️ **Components**

1. **PromptManager** (`src/utils/prompts/prompt_manager.py`)
   - Core prompt management functionality
   - Template storage and retrieval
   - Variable substitution

2. **PromptService** (`src/services/prompt_service.py`)
   - Service layer for prompt operations
   - Business logic and validation

3. **PromptController** (`src/controllers/prompt_controller.py`)
   - REST API endpoints for prompt management
   - HTTP interface for frontend integration

4. **Configuration Files**
   - `config/custom_prompts.json` - File-based prompt storage
   - Environment variables for settings

## 🎯 **Storage Options Ranking**

### 1. **📁 File-Based Storage (Recommended for Most Cases)**
**Location**: `config/custom_prompts.json`

**Pros**:
- ✅ Simple to manage and version control
- ✅ Easy to backup and deploy
- ✅ No database dependencies
- ✅ Human-readable and editable
- ✅ Fast loading and no query overhead

**Cons**:
- ❌ Not suitable for frequent runtime changes
- ❌ No user-specific permissions
- ❌ Limited concurrent editing

**Best for**: Static prompts, system-level templates, development/staging

### 2. **🗄️ Database Storage (For Dynamic Use Cases)**
**Location**: `StoredPrompt` model in database

**Pros**:
- ✅ Runtime prompt creation/editing
- ✅ User-specific prompts
- ✅ Advanced querying and filtering
- ✅ Audit trails and versioning
- ✅ Concurrent access handling

**Cons**:
- ❌ More complex setup
- ❌ Database dependency
- ❌ Requires migration management

**Best for**: User-generated prompts, multi-tenant applications, enterprise features

### 3. **💾 Hybrid Approach (Recommended for Production)**
Combine both file-based defaults with database overrides:
- System prompts in files
- User/custom prompts in database
- Fallback mechanism

## 📖 **Usage Examples**

### Basic Prompt Usage
```python
from src.services.prompt_service import PromptService

prompt_service = PromptService()

# Get a simple prompt
default_prompt = prompt_service.get_default_prompt()

# Use a template with variables
tutor_prompt = prompt_service.get_formatted_prompt(
    "tutor", 
    subject="Python Programming", 
    level="beginner"
)
```

### Chat Integration
```python
# In chat service
response = chat_service.send_message(
    chat_id=1,
    user_message="Explain variables",
    prompt_name="tutor",
    prompt_variables={"subject": "Python", "level": "beginner"}
)
```

### API Usage
```bash
# List all prompts
curl GET /api/prompts/

# Get specific prompt
curl GET /api/prompts/tutor

# Format prompt with variables
curl -X POST /api/prompts/tutor/format \
  -H "Content-Type: application/json" \
  -d '{"variables": {"subject": "Math", "level": "intermediate"}}'

# Create custom prompt
curl -X POST /api/prompts/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my_custom_prompt",
    "template": "You are a {role} expert. Help with {task}.",
    "category": "general",
    "description": "Custom role-based assistant",
    "variables": ["role", "task"]
  }'
```

## 🔧 **Configuration**

### Environment Variables
```env
# Prompt settings
PROMPT_FILE_PATH=config/custom_prompts.json
DEFAULT_PROMPT_CATEGORY=general
MAX_PROMPT_LENGTH=5000
```

### File Structure
```
server/
├── config/
│   └── custom_prompts.json      # Custom prompt definitions
├── src/
│   ├── utils/
│   │   └── prompts/
│   │       └── prompt_manager.py # Core prompt management
│   ├── services/
│   │   └── prompt_service.py     # Service layer
│   ├── controllers/
│   │   └── prompt_controller.py  # API endpoints
│   └── models/
│       └── prompt_model.py       # Database model (optional)
```

## 📝 **Prompt Template Syntax**

### Basic Template
```json
{
  "name": "example_prompt",
  "template": "You are a helpful assistant specializing in {domain}.",
  "variables": ["domain"]
}
```

### Advanced Template
```json
{
  "name": "advanced_tutor",
  "template": "You are a {expertise_level} tutor teaching {subject} to {student_level} students. Your teaching style should be {teaching_style}. Focus on {learning_objectives}.",
  "variables": ["expertise_level", "subject", "student_level", "teaching_style", "learning_objectives"],
  "category": "educational",
  "description": "Advanced educational tutor with multiple customization options"
}
```

## 🎨 **Prompt Categories**

- **General**: Basic assistant prompts
- **Educational**: Teaching and tutoring prompts
- **Creative**: Writing and creative assistance
- **Technical**: Programming and technical help
- **Business**: Business and professional prompts
- **Customer Service**: Support and service prompts

## 🔄 **Integration with Chat System**

The prompt system integrates seamlessly with your existing chat architecture:

1. **Chat Controller** can accept prompt parameters
2. **Chat Service** validates and formats prompts
3. **AI Service** receives formatted prompts
4. **Message History** preserves prompt context

## 🚀 **Best Practices**

### 1. **Prompt Design**
- Keep prompts clear and specific
- Use meaningful variable names
- Include context and constraints
- Test with various inputs

### 2. **Organization**
- Use descriptive names
- Categorize appropriately
- Document variable requirements
- Version control changes

### 3. **Performance**
- Cache frequently used prompts
- Minimize variable complexity
- Validate inputs early
- Monitor token usage

### 4. **Security**
- Sanitize user inputs
- Validate template variables
- Limit prompt length
- Audit prompt changes

## 🔮 **Future Enhancements**

1. **Prompt Versioning**: Track prompt changes over time
2. **A/B Testing**: Test different prompt variations
3. **Analytics**: Track prompt performance and usage
4. **Templates**: Pre-built prompt templates for common use cases
5. **Import/Export**: Bulk prompt management features
6. **Permissions**: Role-based prompt access control

This architecture provides a solid foundation for prompt management while maintaining flexibility for future enhancements!
