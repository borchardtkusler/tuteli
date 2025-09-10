export interface Card {
  id: string;
  back: string;
  order: number;
  front: string;
  flashcardId: string;
}

export interface CreateCardData {
  back: string;
  order: number;
  front: string;
  flashcardId: string;
}

export interface UpdateCardData {
  back?: string;
  order?: number;
  front?: string;
}


