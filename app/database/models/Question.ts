 import { Option } from './Option'; 

export interface Question {
  id: string;
  order: number;
  title: string;
  quizId: string;
  options?: Option[]
}

export interface CreateQuestionData {
  order: number;
  title: string;
  quizId: string;
  options?: Option[]
}

export interface UpdateQuestionData {
  order?: number;
  title?: string;
  options?: Option[]
}


