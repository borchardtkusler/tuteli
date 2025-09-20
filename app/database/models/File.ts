export interface File {
  id: string;
  type: string;
  address: string;
  messageId: string;
}

export interface CreateFileData {
  type: string;
  address: string;
  messageId: string;
}

export interface UpdateFileData {
  type?: string;
  address?: string;
}

