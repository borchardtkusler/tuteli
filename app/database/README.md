# Database Structure - Tuteli

Database layer built with Drizzle ORM + SQLite and Zustand stores for state management.

## 📁 Directory Structure

```
database/
├── models/           # TypeScript interfaces and types
├── repositories/     # CRUD operations for each entity
├── services/         # Centralized database service
├── migrations/       # Database migration files
├── schema.ts         # Drizzle ORM schema definitions
├── datatypes.ts      # Custom types and enums
├── index.ts          # Database configuration
└── README.md         # This documentation
```

## 🏗️ Architecture Overview

### Database Schema (`schema.ts`)
Defines all database tables using Drizzle ORM:
- **users** - User accounts and learning preferences
- **chats** - Conversation threads
- **messages** - Chat messages
- **folders** - Organization folders
- **files** - File attachments
- **quizzes** - Quiz definitions
- **questions** - Quiz questions
- **options** - Question options
- **flashcards** - Flashcard sets
- **cards** - Individual flashcards
- **parsed_documents** - Processed documents
- **prompts** - AI prompts

### Models (`models/`)
TypeScript interfaces for type safety:
- `User.ts` - User interfaces and types
- `Chat.ts` - Chat-related types
- `Message.ts` - Message interfaces
- `Folder.ts` - Folder types
- `Quiz.ts` - Quiz and question types
- `Flashcard.ts` - Flashcard types

### Repositories (`repositories/`)
Data access layer with CRUD operations:
- `BaseRepository.ts` - Common operations base class
- `UserRepository.ts` - User-specific operations
- `ChatRepository.ts` - Chat operations
- `MessageRepository.ts` - Message operations
- `FolderRepository.ts` - Folder operations
- Other entity-specific repositories

### Services (`services/`)
- `DatabaseService.ts` - Centralized service managing all repositories

## 🚀 Generating Migrations

When you modify the schema, generate new migration files:
```bash
# Generate migration after schema changes
npx drizzle-kit generate

# Or with custom migration name
npx drizzle-kit generate --name "add_new_table"
```

## 🗄️ Stores (Zustand)

State management stores located in `/store/database/`:

### UserStore
Available methods:
- `createUser(userData)`
- `loadCurrentUser(userId)`
- `updateUser(userId, updates)`
- `deleteUser(userId)`
- `setCurrentUser(user)`
- `clearCurrentUser()`

### ChatStore
Available methods:
- `createChat(chatData)`
- `loadChats()`
- `loadChatsByFolder(folderId)`
- `updateChat(chatId, updates)`
- `deleteChat(chatId)`
- `setCurrentChat(chat)`
- `clearCurrentChat()`

### FolderStore
Available methods:
- `createFolder(folderData)`
- `loadUserFolders(userId)`
- `updateFolder(folderId, updates)`
- `deleteFolder(folderId)`
- `setCurrentFolder(folder)`
- `clearCurrentFolder()`

## 🔧 Database Configuration

The database is configured in `index.ts` with:
- **Driver**: expo-sqlite
- **ORM**: Drizzle ORM
- **Schema**: All tables defined in `schema.ts`
- **Migrations**: Auto-generated in `/migrations/`

## 📊 Naming Conventions

- **Database**: `snake_case` for table and column names
- **TypeScript**: `camelCase` for interfaces and properties
- **Files**: `PascalCase` for model/repository files

Example:
```sql
-- Database
users (id, name, email, learning_style, created_at)

-- TypeScript
User { id, name, email, learningStyle, createdAt }
```


