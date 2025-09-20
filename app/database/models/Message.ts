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
  files: any[]; 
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

