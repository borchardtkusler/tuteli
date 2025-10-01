import { SenderType } from '../../types';
import { File } from './File';

export interface Message {
	id: string;
	createdAt: Date;
	sender: SenderType;
	content: string;
	chatId: string;
}

export interface MessageWithFiles extends Message {
	files: any[];
}

export interface CreateMessageData {
	sender: SenderType;
	content: string;
	chatId: string;
	createdAt?: Date;
	files?: File[];
}

export interface UpdateMessageData {
	content?: string;
}
