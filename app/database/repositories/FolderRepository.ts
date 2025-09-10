import { BaseRepository } from './BaseRepository';
import { folders } from '../schema';
import { eq, and } from 'drizzle-orm';
import { db } from '../index';
import { Folder, CreateFolderData, UpdateFolderData } from '../models/Folder';

export class FolderRepository extends BaseRepository<Folder, CreateFolderData, UpdateFolderData> {
  protected table = folders;
  
  /**
   * Find all folders by user ID.
   * @param userId 
   * @returns 
   */
  async findByUserId(userId: string): Promise<Folder[]> {
    return this.findMany({ userId } as Partial<Folder>);
  }
}
