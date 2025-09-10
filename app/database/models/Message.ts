import { Sender } from '../datatypes';
 import { File } from './File'; 

export interface Message {
  id: string;
  createdAt: Date;
  sender: Sender;
  content: string;
  chatId: string;
}

export interface MessageWithFiles extends Message {
  files: any[]; // Use any[] to avoid circular import
}

export interface CreateMessageData {
  sender: Sender;
  content: string;
  chatId: string;
  files?: File[]; 
}

export interface UpdateMessageData {
  content?: string;
}

