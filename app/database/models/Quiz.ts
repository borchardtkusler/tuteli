import { Question } from "./Question";

export interface Quiz {
  id: string;
  title: string;
  chatId: string;
  questions?: Question[];
}

export interface CreateQuizData {
  title: string;
  chatId: string;
  questions?: Question[];
}

export interface UpdateQuizData {
  title?: string;
  questions?: Question[];
}

