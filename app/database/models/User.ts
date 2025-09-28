import { LearningStyleId, DifficultyId } from '../../types';

export interface User {
	id: string;
	name: string;
	learningStyle?: LearningStyleId;
	difficulties: DifficultyId[];
}

export interface CreateUserData {
	id: string;
	name: string;
	learningStyle?: LearningStyleId;
	difficulties?: DifficultyId[];
}

export interface UpdateUserData {
	name?: string;
	learningStyle?: LearningStyleId;
	difficulties?: DifficultyId[];
}
