import { Difficulty as DifficultyType } from '../datatypes';

export interface Prompt {
  id: string;
  difficulty?: DifficultyType;
  message: string;
}

export interface CreatePromptData {
  difficulty?: DifficultyType;
  message: string;
}

export interface UpdatePromptData {
  difficulty?: DifficultyType;
  message?: string;
}


