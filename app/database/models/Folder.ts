export interface Folder {
  id: string;
  name: string;
  address?: string;
  color?: string;
  userId: string;
}

export interface CreateFolderData {
  name: string;
  address?: string;
  color?: string;
  userId: string;
}

export interface UpdateFolderData {
  name?: string;
  color?: string;
}

