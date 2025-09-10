import { BaseRepository } from './BaseRepository';
import { cards } from '../schema';
import { Card, CreateCardData, UpdateCardData } from '../models/Card';

export class CardRepository extends BaseRepository<Card, CreateCardData, UpdateCardData> {
  protected table = cards;

  async findByFlashcardId(flashcardId: string): Promise<Card[]> {
    return this.findMany({ flashcardId } as Partial<Card>);
  }
}
