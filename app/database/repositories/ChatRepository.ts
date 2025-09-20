import { BaseRepository } from './BaseRepository';
import { chats, messages, quizzes, flashcards, parsedDocuments } from '../schema';
import { Chat, CreateChatData, UpdateChatData, } from '../models/Chat';
import { eq } from 'drizzle-orm';
import { db } from '../index';

export class ChatRepository extends BaseRepository<Chat, CreateChatData, UpdateChatData> {
  protected table = chats;

  /**
   * Get all chats by folder ID.
   * @param folderId 
   * @returns 
   */
  async findByFolderId(folderId: string): Promise<Chat[]> {
    return this.findMany({ folderId } as Chat);
  }

  /**
   * Find chat by ID with all related data (messages, quizzes, flashcards, parsedDocument)
   * @param id 
   * @returns Complete Chat with all relations
   */
  async findByIdComplete(id: string): Promise<Chat | null> {
    try {
      const chat = await this.findById(id);
      if (!chat) return null;

      const [chatMessages, chatQuizzes, chatFlashcards, chatParsedDocs] = await Promise.all([
        db.select().from(messages).where(eq(messages.chatId, id)),
        db.select().from(quizzes).where(eq(quizzes.chatId, id)),
        db.select().from(flashcards).where(eq(flashcards.chatId, id)),
        db.select().from(parsedDocuments).where(eq(parsedDocuments.chatId, id))
      ]);

      return {
        ...chat,
        messages: chatMessages,
        quizzes: chatQuizzes,
        flashcards: chatFlashcards,
        parsedDocument: chatParsedDocs[0] || null 
      } as Chat;
    } catch (error) {
      console.error('Error fetching complete chat:', error);
      return null;
    }
  }
}
