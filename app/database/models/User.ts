import { LearningStyle, Difficulty } from '../datatypes';

export interface User {
  id: string;
  name: string;
  learningStyle?: LearningStyle;
  difficulties: Difficulty[];
}

export interface CreateUserData {
  name: string;
  learningStyle?: LearningStyle;
  difficultyIds?: string[];
}

export interface UpdateUserData {
  name?: string;
  learningStyle?: LearningStyle;
  difficultyIds?: string[];
}

