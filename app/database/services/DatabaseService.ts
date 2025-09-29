import { UserRepository } from '../repositories/UserRepository';
import { FolderRepository } from '../repositories/FolderRepository';
import { ChatRepository } from '../repositories/ChatRepository';
import { MessageRepository } from '../repositories/MessageRepository';
import { QuizRepository } from '../repositories/QuizRepository';
import { FlashcardRepository } from '../repositories/FlashcardRepository';
import { QuestionRepository } from '../repositories/QuestionRepository';
import { OptionRepository } from '../repositories/OptionRepository';
import { CardRepository } from '../repositories/CardRepository';
import { ParsedDocumentRepository } from '../repositories/ParsedDocumentRepository';

class DatabaseService {
	private static instance: DatabaseService;

	public readonly users: UserRepository;
	public readonly folders: FolderRepository;
	public readonly chats: ChatRepository;
	public readonly messages: MessageRepository;
	public readonly quizzes: QuizRepository;
	public readonly flashcards: FlashcardRepository;
	public readonly questions: QuestionRepository;
	public readonly options: OptionRepository;
	public readonly cards: CardRepository;
	public readonly parsedDocuments: ParsedDocumentRepository;

	private constructor() {
		this.users = new UserRepository();
		this.folders = new FolderRepository();
		this.chats = new ChatRepository();
		this.messages = new MessageRepository();
		this.quizzes = new QuizRepository();
		this.flashcards = new FlashcardRepository();
		this.questions = new QuestionRepository();
		this.options = new OptionRepository();
		this.cards = new CardRepository();
		this.parsedDocuments = new ParsedDocumentRepository();
	}

	public static getInstance(): DatabaseService {
		if (!DatabaseService.instance) {
			DatabaseService.instance = new DatabaseService();
		}
		return DatabaseService.instance;
	}

	async getUserWithAllData(userId: string) {
		const user = await this.users.findById(userId);
		if (!user) return null;

		const folders = await this.folders.findByUserId(userId);
		const chats = await this.chats.findAll();
		const userChats = chats.filter((chat) =>
			folders.some((folder) => folder.id === chat.folderId)
		);

		return {
			user,
			folders,
			chats: userChats,
		};
	}

	async getChatWithAllData(chatId: string) {
		const chat = await this.chats.findById(chatId);
		if (!chat) return null;

		const quizzes = await this.quizzes.findByChatId(chatId);
		const flashcards = await this.flashcards.findByChatId(chatId);
		const messages = await this.messages.findByChatIdWithFiles(chatId);

		return {
			chat,
			quizzes,
			flashcards,
			messages,
		};
	}

	/**
	 * Clear ALL data from the database (DANGER: This will delete everything!)
	 */
	async clearAllData(): Promise<void> {
		console.warn('🚨 CLEARING ALL DATABASE DATA 🚨');

		// Delete in order to respect foreign key constraints
		await this.options.deleteAll();
		await this.questions.deleteAll();
		await this.quizzes.deleteAll();

		await this.cards.deleteAll();
		await this.flashcards.deleteAll();

		await this.messages.deleteAll();
		await this.parsedDocuments.deleteAll();
		await this.chats.deleteAll();

		await this.folders.deleteAll();
		await this.users.deleteAll();

		console.log('✅ All data cleared successfully');
	}
}

export const databaseService = DatabaseService.getInstance();
