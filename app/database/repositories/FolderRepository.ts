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

	/**
	 * Find the default folder for a user.
	 * @param userId
	 * @returns Default folder or null if not found
	 */
	async findDefaultByUserId(userId: string): Promise<Folder | null> {
		const result = await db
			.select()
			.from(folders)
			.where(and(eq(folders.userId, userId), eq(folders.name, 'default')))
			.limit(1);

		if (result.length === 0) return null;

		const dbFolder = result[0];
		return {
			id: dbFolder.id,
			name: dbFolder.name,
			address: dbFolder.address || undefined,
			color: dbFolder.color || undefined,
			userId: dbFolder.userId,
		};
	}

	/**
	 * Get or create default folder for a user.
	 * @param userId
	 * @returns Default folder
	 */
	async getOrCreateDefault(userId: string): Promise<Folder> {
		let defaultFolder = await this.findDefaultByUserId(userId);

		if (!defaultFolder) {
			// Create default folder if it doesn't exist
			const defaultFolderData = await db
				.insert(folders)
				.values({
					id: `folder-${Date.now()}-${Math.random()}`,
					name: 'default',
					color: '#6366f1',
					userId: userId,
				})
				.returning();

			const dbFolder = defaultFolderData[0];
			defaultFolder = {
				id: dbFolder.id,
				name: dbFolder.name,
				address: dbFolder.address || undefined,
				color: dbFolder.color || undefined,
				userId: dbFolder.userId,
			};
		}

		return defaultFolder;
	}
}
