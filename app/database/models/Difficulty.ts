import { Difficulty as DifficultyType } from '../datatypes';

export interface Difficulty {
  id: string;
  name: DifficultyType;
}

export interface CreateDifficultyData {
  name: DifficultyType;
}

export interface UpdateDifficultyData {
  name?: DifficultyType;
}


