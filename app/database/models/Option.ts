export interface Option {
  id: string;
  content: string;
  isCorrect: boolean;
  questionId: string;
}

export interface CreateOptionData {
  content: string;
  isCorrect: boolean;
  questionId: string;
}

export interface UpdateOptionData {
  content?: string;
  isCorrect?: boolean;
}


