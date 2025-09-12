// import { Card } from './Card'; // Removed to avoid circular import

export interface Flashcard {
  id: string;
  title: string;
  chatId: string;
}

export interface FlashcardWithCards extends Flashcard {
  cards: any[]; 
}

export interface CreateFlashcardData {
  title: string;
  chatId: string;
}

export interface UpdateFlashcardData {
  title?: string;
}


