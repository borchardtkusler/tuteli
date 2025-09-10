import { sqliteTable, text, integer, primaryKey } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  learningStyle: text('learning_style', { 
    enum: ['visual', 'auditivo', 'leitura', 'cinestesico'] 
  }),
});

export const folders = sqliteTable('folders', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  address: text('address'),
  color: text('color'),
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
});

export const chats = sqliteTable('chats', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  folderId: text('folder_id').references(() => folders.id, { onDelete: 'cascade' }),
});

export const messages = sqliteTable('messages', {
  id: text('id').primaryKey(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  
  sender: text('sender', { 
    enum: ['ai', 'user'] 
  }),
  content: text('content').notNull(),
  chatId: text('chat_id').notNull().references(() => chats.id, { onDelete: 'cascade' }),
});

export const files = sqliteTable('files', {
  id: text('id').primaryKey(),
  type: text('type').notNull(),
  address: text('address').notNull(),
  messageId: text('message_id').notNull().references(() => messages.id, { onDelete: 'cascade' }),
});

export const quizzes = sqliteTable('quizzes', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  chatId: text('chat_id').notNull().references(() => chats.id, { onDelete: 'cascade' }),
});

export const questions = sqliteTable('questions', {
  id: text('id').primaryKey(),
  order: integer('order').notNull(),
  title: text('title').notNull(),
  quizId: text('quiz_id').notNull().references(() => quizzes.id, { onDelete: 'cascade' }),
});

export const options = sqliteTable('options', {
  id: text('id').primaryKey(),
  content: text('content').notNull(),
  isCorrect: integer('is_correct', { mode: 'boolean' }).notNull(),
  questionId: text('question_id').notNull().references(() => questions.id, { onDelete: 'cascade' }),
});

export const flashcards = sqliteTable('flashcards', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  chatId: text('chat_id').notNull().references(() => chats.id, { onDelete: 'cascade' }),
});

export const cards = sqliteTable('cards', {
  id: text('id').primaryKey(),
  back: text('back').notNull(),
  order: integer('order').notNull(),
  front: text('front').notNull(),
  flashcardId: text('flashcard_id').notNull().references(() => flashcards.id, { onDelete: 'cascade' }),
});

export const prompts = sqliteTable('prompts', {
  id: text('id').primaryKey(),
  difficulty: text('difficulty'),
  message: text('message').notNull(), 
});

export const difficulties = sqliteTable('difficulties', {
  id: text('id').primaryKey(),
  name: text('name', { 
    enum: [
      'dislexia', 
      'tdah', 
      'discalculia', 
      'espectro_autista', 
      'dificuldade_de_concentracao'
    ] 
  }).notNull().unique(),
});

export const difficultyToUser = sqliteTable('difficulties_to_users', {
  userId: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  difficultyId: text('difficulty_id').notNull().references(() => difficulties.id, { onDelete: 'cascade' }),
}, (table) => {
  return {
    pk: primaryKey({ columns: [table.userId, table.difficultyId] }),
  };
});

export const difficultyToPrompt = sqliteTable('difficulties_to_prompts', {
  promptId: text('prompt_id').notNull().references(() => prompts.id, { onDelete: 'cascade' }),
  difficultyId: text('difficulty_id').notNull().references(() => difficulties.id, { onDelete: 'cascade' }),
}, (table) => {
  return {
    pk: primaryKey({ columns: [table.promptId, table.difficultyId] }),
  };
});

export const parsedDocuments = sqliteTable('parsed_documents', {
  id: text('id').primaryKey(),
  address: text('address').notNull(),
  chatId: text('chat_id').notNull().references(() => chats.id, { onDelete: 'cascade' }),
});