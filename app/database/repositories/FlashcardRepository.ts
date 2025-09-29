import { BaseRepository } from './BaseRepository';
import { flashcards, cards } from '../schema';
import { Flashcard, CreateFlashcardData, UpdateFlashcardData, FlashcardWithCards } from '../models/Flashcard';
import { eq } from 'drizzle-orm';
import { db } from '../index';

export class FlashcardRepository extends BaseRepository<Flashcard, CreateFlashcardData, UpdateFlashcardData> {
  protected table = flashcards;

  /**
   * Find flashcards by chat ID.
   * @param chatId 
   * @returns 
   */
  async findByChatId(chatId: string): Promise<Flashcard[]> {
    return this.findMany({ chatId } as Partial<Flashcard>);
  }

  /**
   * Find flashcards by title.
   * @param title 
   * @returns 
   */
  async findByTitle(title: string): Promise<Flashcard[]> {
    return this.findMany({ title } as Partial<Flashcard>);
  }

  /**
   * Find flashcard by ID with all cards
   * @param id 
   * @returns Complete Flashcard with cards
   */
  async findByIdComplete(id: string): Promise<FlashcardWithCards | null> {
    try {
      const flashcard = await this.findById(id);
      if (!flashcard) return null;
      const flashcardCards = await db
        .select()
        .from(cards)
        .where(eq(cards.flashcardId, id));

      return {
        ...flashcard,
        cards: flashcardCards
      } as FlashcardWithCards;
    } catch (error) {
      console.error('Error fetching complete flashcard:', error);
      return null;
    }
  }

  /**
   * Find all flashcards by chat ID with complete data
   * @param chatId 
   * @returns Complete Flashcards with cards
   */
  async findByChatIdComplete(chatId: string): Promise<FlashcardWithCards[]> {
    try {
      const chatFlashcards = await this.findByChatId(chatId);
      
      const completeFlashcards = await Promise.all(
        chatFlashcards.map(async (flashcard) => {
          return await this.findByIdComplete(flashcard.id);
        })
      );

      return completeFlashcards.filter(Boolean) as FlashcardWithCards[];
    } catch (error) {
      console.error('Error fetching complete flashcards:', error);
      return [];
    }
  }
}
