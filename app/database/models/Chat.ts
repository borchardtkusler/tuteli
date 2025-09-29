import { ParsedDocument } from "./ParsedDocument";

export interface Chat {
  id: string;
  title: string;
  folderId?: string;
  parserDocument ?: ParsedDocument[]
}

export interface CreateChatData {
  title: string;
  folderId?: string;
  parserDocument ?: ParsedDocument[]
}

export interface UpdateChatData {
  title?: string;
  folderId?: string;
}

