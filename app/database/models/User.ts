import { LearningStyleId, DifficultyId } from '../../types';

export interface User {
	id: string;
	name: string;
	age: number;
	learningStyle?: LearningStyleId;
	difficulties: DifficultyId[];
}

export interface CreateUserData {
	id: string;
	name: string;
	age: number;
	learningStyle?: LearningStyleId;
	difficulties?: DifficultyId[];
}

export interface UpdateUserData {
	name?: string;
	age?: number;
	learningStyle?: LearningStyleId;
	difficulties?: DifficultyId[];
}
