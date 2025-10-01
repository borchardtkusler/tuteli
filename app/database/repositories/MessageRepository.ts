import { BaseRepository } from './BaseRepository';
import { messages, files } from '../schema';
import { eq, desc, and } from 'drizzle-orm';
import { db } from '../index';
import { Message, CreateMessageData, UpdateMessageData, MessageWithFiles } from '../models/Message';
import { File } from '../models/File';

export class MessageRepository extends BaseRepository<
	Message,
	CreateMessageData,
	UpdateMessageData
> {
	protected table = messages;

	async findById(id: string): Promise<Message | null> {
		const results = await db.select().from(this.table).where(eq(this.table.id, id));

		if (results.length === 0) return null;

		return {
			...results[0],
			createdAt: new Date(results[0].createdAt),
		} as Message;
	}

	async create(data: CreateMessageData): Promise<Message> {
		const now = new Date();
		const createData = {
			...data,
			id: `message-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
			createdAt: (data.createdAt || now).getTime(),
		};

		const result = await db.insert(this.table).values(createData).returning();

		return {
			...result[0],
			createdAt: new Date(result[0].createdAt),
		} as Message;
	}

	/**
	 * create message with files or no
	 * @param data
	 * @returns
	 */
	async createWithFiles(data: CreateMessageData): Promise<MessageWithFiles> {
		const message = await this.create(data);

		if (data.files && data.files.length > 0) {
			const fileData = data.files.map((file) => ({
				id: `file-${Date.now()}-${Math.random()}`,
				type: file.type,
				address: file.address,
				messageId: message.id,
			}));
			await db.insert(files).values(fileData);
		}

		return this.findByIdWithFiles(message.id) as Promise<MessageWithFiles>;
	}

	/**
	 * Find a message by ID and include its files.
	 * @param id
	 * @returns
	 */
	async findByIdWithFiles(id: string): Promise<MessageWithFiles | null> {
		const message = await this.findById(id);
		if (!message) return null;

		const messageFiles = await db.select().from(files).where(eq(files.messageId, id));

		return {
			...message,
			files: messageFiles as File[],
		};
	}

	/**
	 * Find messages by chat ID.
	 * @param chatId
	 * @returns
	 */
	async findByChatId(chatId: string): Promise<Message[]> {
		const results = await db
			.select()
			.from(this.table)
			.where(eq(this.table.chatId, chatId))
			.orderBy(desc(this.table.createdAt));

		return results.map((result) => ({
			...result,
			createdAt: new Date(result.createdAt),
		})) as Message[];
	}

	/**
	 * Find messages by chat ID and include their files.
	 * @param chatId
	 * @returns
	 */
	async findByChatIdWithFiles(chatId: string): Promise<MessageWithFiles[]> {
		const messages = await this.findByChatId(chatId);

		const messagesWithFiles: MessageWithFiles[] = [];
		for (const message of messages) {
			const messageWithFiles = await this.findByIdWithFiles(message.id);
			if (messageWithFiles) {
				messagesWithFiles.push(messageWithFiles);
			}
		}

		return messagesWithFiles;
	}

	/**
	 * Find messages by chat ID and sender.
	 * @param chatId
	 * @param sender
	 * @returns
	 */
	async findBySender(chatId: string, sender: 'ai' | 'user'): Promise<Message[]> {
		const results = await db
			.select()
			.from(this.table)
			.where(and(eq(this.table.chatId, chatId), eq(this.table.sender, sender)))
			.orderBy(desc(this.table.createdAt));

		// Convert timestamp back to Date
		return results.map((result) => ({
			...result,
			createdAt: new Date(result.createdAt),
		})) as Message[];
	}

	/**
	 *  Get recent messages for a chat, limited by the specified number.
	 * @param chatId
	 * @param limit
	 * @returns
	 */
	async getRecentMessages(chatId: string, limit: number = 5): Promise<Message[]> {
		const results = await db
			.select()
			.from(this.table)
			.where(eq(this.table.chatId, chatId))
			.orderBy(desc(this.table.createdAt))
			.limit(limit);

		// Convert timestamp back to Date
		return results.map((result) => ({
			...result,
			createdAt: new Date(result.createdAt),
		})) as Message[];
	}
}
