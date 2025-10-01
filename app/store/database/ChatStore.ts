import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { databaseService } from '../../database/services/DatabaseService';
import { Chat, CreateChatData, UpdateChatData } from '../../database/models/Chat';
import { Message, CreateMessageData, UpdateMessageData } from '../../database/models/Message';
import { Quiz, CreateQuizData, UpdateQuizData } from '../../database/models/Quiz';
import {
	Flashcard,
	CreateFlashcardData,
	UpdateFlashcardData,
} from '../../database/models/Flashcard';
import { ParsedDocument, CreateParsedDocumentData } from '../../database/models/ParsedDocument';
import { File, CreateFileData } from '../../database/models/File';
import { db } from '../../database';
import { files } from '../../database/schema';

interface ChatStoreState {
	chats: Chat[];
	currentChat: Chat | null;
	currentChatMessages: Message[];
	currentChatQuizzes: Quiz[];
	currentChatFlashcards: Flashcard[];
	currentChatParsedDocuments: ParsedDocument[];
	loading: boolean;
	error: string | null;
}

interface ChatStoreActions {
	setCurrentChat: (chatId: string) => Promise<void>;
	refreshCurrentChat: () => Promise<void>;
	clearCurrentChat: () => void;

	getLastAIMessages: (limit?: number) => Message[];
	getAIMessagesContext: () => string[];
	getChatById: (chatId: string) => Chat | undefined;

	createChat: (chatData: CreateChatData) => Promise<Chat | null>;
	updateChat: (chatId: string, chatData: UpdateChatData) => Promise<Chat | null>;
	deleteChat: (chatId: string) => Promise<boolean>;

	createMessage: (messageData: CreateMessageData) => Promise<Message | null>;
	updateMessage: (messageId: string, updates: UpdateMessageData) => Promise<Message | null>;
	deleteMessage: (messageId: string) => Promise<boolean>;

	createQuiz: (quizData: CreateQuizData) => Promise<Quiz | null>;
	updateQuiz: (quizId: string, updates: UpdateQuizData) => Promise<Quiz | null>;
	deleteQuiz: (quizId: string) => Promise<boolean>;

	createFlashcard: (flashcardData: CreateFlashcardData) => Promise<Flashcard | null>;
	updateFlashcard: (
		flashcardId: string,
		updates: UpdateFlashcardData
	) => Promise<Flashcard | null>;
	deleteFlashcard: (flashcardId: string) => Promise<boolean>;

	// Parsed Documents
	addParsedDocument: (
		documentData: CreateParsedDocumentData
	) => Promise<ParsedDocument | null>;
	getParsedDocuments: (chatId: string) => Promise<ParsedDocument[]>;

	// Files
	addFileToMessage: (fileData: CreateFileData) => Promise<File | null>;
	getMessageFiles: (messageId: string) => Promise<File[]>;

	loadChatsByFolderId: (folderId: string) => Promise<void>;

	setLoading: (loading: boolean) => void;
	setError: (error: string | null) => void;
	clearError: () => void;
	reset: () => void;
}

export type ChatStore = ChatStoreState & ChatStoreActions;

export const useChatStore = create<ChatStore>()(
	devtools(
		(set, get) => ({
			chats: [],
			currentChat: null,
			currentChatMessages: [],
			currentChatQuizzes: [],
			currentChatFlashcards: [],
			currentChatParsedDocuments: [],
			loading: false,
			error: null,

			setCurrentChat: async (chatId: string) => {
				set({ loading: true, error: null });

				try {
					let chat = get().chats.find((c) => c.id === chatId);

					if (!chat) {
						const foundChat = await databaseService.chats.findById(chatId);

						if (!foundChat) {
							throw new Error('Chat not found');
						}
						chat = foundChat;
						set((state) => ({
							chats: [...state.chats, chat!],
						}));
					}

					const [messages, quizzes, flashcards] = await Promise.all([
						databaseService.messages.findByChatId(chatId),
						databaseService.quizzes.findByChatId(chatId),
						databaseService.flashcards.findByChatId(chatId),
					]);

					set({
						currentChat: chat,
						currentChatMessages: messages,
						currentChatQuizzes: quizzes,
						currentChatFlashcards: flashcards,
						loading: false,
					});
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error loading chat',
						loading: false,
					});
				}
			},

			refreshCurrentChat: async () => {
				const currentChat = get().currentChat;
				if (!currentChat) return;

				await get().setCurrentChat(currentChat.id);
			},

			clearCurrentChat: () =>
				set({
					currentChat: null,
					currentChatMessages: [],
					currentChatQuizzes: [],
					currentChatFlashcards: [],
				}),

			getLastAIMessages: (limit = 5) => {
				const messages = get().currentChatMessages;
				return messages
					.filter((msg) => msg.sender === 'ai')
					.slice(-limit)
					.reverse();
			},

			getAIMessagesContext: () => {
				const messages = get().currentChatMessages;
				
				// Busca todas as mensagens da IA ordenadas cronologicamente
				const allAIMessages = messages
					.filter(msg => msg.sender === 'ai')
					.sort((a, b) => {
						const dateA = a.createdAt instanceof Date ? a.createdAt : new Date(a.createdAt);
						const dateB = b.createdAt instanceof Date ? b.createdAt : new Date(b.createdAt);
						return dateA.getTime() - dateB.getTime(); // Ordem cronológica
					});

				const content: string[] = [];
				
				// Sempre adiciona a PRIMEIRA mensagem da IA (mais antiga)
				if (allAIMessages.length > 0) {
					content.push(allAIMessages[0].content);
				}
				
				// Adiciona as últimas 4 mensagens da IA (evitando duplicatas)
				const lastAIMessages = get().getLastAIMessages(4);
				lastAIMessages.forEach(msg => {
					if (!content.includes(msg.content)) {
						content.push(msg.content);
					}
				});

				return content;
			},

			getChatById: (chatId: string) =>
				get().chats.find((chat) => chat.id === chatId),

			loadChatsByFolderId: async (folderId: string) => {
				set({ loading: true, error: null });
				try {
					const chats =
						await databaseService.chats.findByFolderId(
							folderId
						);
					set({ chats, loading: false });
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error loading folder chats',
						loading: false,
					});
				}
			},

			createChat: async (chatData: CreateChatData) => {
				set({ loading: true, error: null });
				try {
					let finalChatData = { ...chatData };

					// If no folderId is provided, use the user's default folder
					if (!finalChatData.folderId) {
						// You can get the current user from somewhere in your app state
						// For now, this assumes you have a way to get the current user ID
						// You might want to pass userId as parameter or get it from UserStore
						// const currentUser = await databaseService.users.GetUnicUser();
						// if (currentUser) {
						//   const defaultFolder = await databaseService.folders.getOrCreateDefault(currentUser.id);
						//   finalChatData.folderId = defaultFolder.id;
						// }
					}

					const chat = await databaseService.chats.create(finalChatData);

					if (chat) {
						set((state) => ({
							chats: [...state.chats, chat],
							loading: false,
						}));
					}
					return chat;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error creating chat',
						loading: false,
					});
					return null;
				}
			},

			updateChat: async (chatId: string, chatData: UpdateChatData) => {
				set({ loading: true, error: null });
				try {
					const updatedChat = await databaseService.chats.update(
						chatId,
						chatData
					);
					if (updatedChat) {
						set((state) => ({
							chats: state.chats.map((chat) =>
								chat.id === chatId
									? {
											...chat,
											...updatedChat,
										}
									: chat
							),
							currentChat:
								state.currentChat?.id === chatId
									? {
											...state.currentChat,
											...updatedChat,
										}
									: state.currentChat,
							loading: false,
						}));
					}
					return updatedChat;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error updating chat',
						loading: false,
					});
					return null;
				}
			},

			deleteChat: async (chatId: string) => {
				set({ loading: true, error: null });
				try {
					const success = await databaseService.chats.delete(chatId);
					if (success) {
						set((state) => ({
							chats: state.chats.filter(
								(chat) => chat.id !== chatId
							),
							currentChat:
								state.currentChat?.id === chatId
									? null
									: state.currentChat,
							currentChatMessages:
								state.currentChat?.id === chatId
									? []
									: state.currentChatMessages,
							currentChatQuizzes:
								state.currentChat?.id === chatId
									? []
									: state.currentChatQuizzes,
							currentChatFlashcards:
								state.currentChat?.id === chatId
									? []
									: state.currentChatFlashcards,
							loading: false,
						}));
					}
					return success;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error deleting chat',
						loading: false,
					});
					return false;
				}
			},

			createMessage: async (messageData: CreateMessageData) => {
				try {
					const message =
						await databaseService.messages.create(messageData);
					if (
						message &&
						get().currentChat?.id === messageData.chatId
					) {
						set((state) => ({
							currentChatMessages: [
								...state.currentChatMessages,
								message,
							],
						}));
					}
					console.log(message);
					return message;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error creating message',
					});
					console.log(error);
					return null;
				}
			},

			updateMessage: async (messageId: string, updates: UpdateMessageData) => {
				try {
					const updatedMessage =
						await databaseService.messages.update(
							messageId,
							updates
						);
					if (updatedMessage) {
						set((state) => ({
							currentChatMessages:
								state.currentChatMessages.map(
									(msg) =>
										msg.id === messageId
											? {
													...msg,
													...updatedMessage,
												}
											: msg
								),
						}));
					}
					return updatedMessage;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error updating message',
					});
					return null;
				}
			},

			deleteMessage: async (messageId: string) => {
				try {
					const success =
						await databaseService.messages.delete(messageId);
					if (success) {
						set((state) => ({
							currentChatMessages:
								state.currentChatMessages.filter(
									(msg) =>
										msg.id !== messageId
								),
						}));
					}
					return success;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error deleting message',
					});
					return false;
				}
			},

			createQuiz: async (quizData: CreateQuizData) => {
				try {
					const quiz = await databaseService.quizzes.create(quizData);
					if (quiz && get().currentChat?.id === quizData.chatId) {
						set((state) => ({
							currentChatQuizzes: [
								...state.currentChatQuizzes,
								quiz,
							],
						}));
					}
					return quiz;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error creating quiz',
					});
					return null;
				}
			},

			updateQuiz: async (quizId: string, updates: UpdateQuizData) => {
				try {
					const updatedQuiz = await databaseService.quizzes.update(
						quizId,
						updates
					);
					if (updatedQuiz) {
						set((state) => ({
							currentChatQuizzes:
								state.currentChatQuizzes.map(
									(quiz) =>
										quiz.id === quizId
											? {
													...quiz,
													...updatedQuiz,
												}
											: quiz
								),
						}));
					}
					return updatedQuiz;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error updating quiz',
					});
					return null;
				}
			},

			deleteQuiz: async (quizId: string) => {
				try {
					const success =
						await databaseService.quizzes.delete(quizId);
					if (success) {
						set((state) => ({
							currentChatQuizzes:
								state.currentChatQuizzes.filter(
									(quiz) => quiz.id !== quizId
								),
						}));
					}
					return success;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error deleting quiz',
					});
					return false;
				}
			},

			createFlashcard: async (flashcardData: CreateFlashcardData) => {
				try {
					const flashcard =
						await databaseService.flashcards.create(
							flashcardData
						);
					if (
						flashcard &&
						get().currentChat?.id === flashcardData.chatId
					) {
						set((state) => ({
							currentChatFlashcards: [
								...state.currentChatFlashcards,
								flashcard,
							],
						}));
					}
					return flashcard;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error creating flashcard',
					});
					return null;
				}
			},

			updateFlashcard: async (
				flashcardId: string,
				updates: UpdateFlashcardData
			) => {
				try {
					const updatedFlashcard =
						await databaseService.flashcards.update(
							flashcardId,
							updates
						);
					if (updatedFlashcard) {
						set((state) => ({
							currentChatFlashcards:
								state.currentChatFlashcards.map(
									(flashcard) =>
										flashcard.id ===
										flashcardId
											? {
													...flashcard,
													...updatedFlashcard,
												}
											: flashcard
								),
						}));
					}
					return updatedFlashcard;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error updating flashcard',
					});
					return null;
				}
			},

			deleteFlashcard: async (flashcardId: string) => {
				try {
					const success =
						await databaseService.flashcards.delete(
							flashcardId
						);
					if (success) {
						set((state) => ({
							currentChatFlashcards:
								state.currentChatFlashcards.filter(
									(flashcard) =>
										flashcard.id !==
										flashcardId
								),
						}));
					}
					return success;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error deleting flashcard',
					});
					return false;
				}
			},

			addParsedDocument: async (documentData: CreateParsedDocumentData) => {
				try {
					set({ loading: true, error: null });
					const newDocument =
						await databaseService.parsedDocuments.create(
							documentData
						);

					if (
						newDocument &&
						get().currentChat?.id === documentData.chatId
					) {
						set((state) => ({
							currentChatParsedDocuments: [
								...state.currentChatParsedDocuments,
								newDocument,
							],
						}));
					}

					return newDocument;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error adding parsed document',
					});
					return null;
				} finally {
					set({ loading: false });
				}
			},

			getParsedDocuments: async (chatId: string) => {
				try {
					const documents =
						await databaseService.parsedDocuments.findByChatId(
							chatId
						);

					if (get().currentChat?.id === chatId) {
						set({ currentChatParsedDocuments: documents });
					}

					return documents;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error loading parsed documents',
					});
					return [];
				}
			},

			// Files - add file to existing message
			addFileToMessage: async (fileData: CreateFileData) => {
				try {
					set({ loading: true, error: null });

					// Insert file directly into files table
					const fileId = `file-${Date.now()}-${Math.random()}`;
					const newFile = {
						id: fileId,
						type: fileData.type,
						address: fileData.address,
						messageId: fileData.messageId,
					};

					// Insert file directly into database
					await db.insert(files).values(newFile);

					return newFile;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error adding file to message',
					});
					return null;
				} finally {
					set({ loading: false });
				}
			},

			getMessageFiles: async (messageId: string) => {
				try {
					const messageWithFiles =
						await databaseService.messages.findByIdWithFiles(
							messageId
						);
					return messageWithFiles?.files || [];
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error loading message files',
					});
					return [];
				}
			},

			setLoading: (loading: boolean) => set({ loading }),
			setError: (error: string | null) => set({ error }),
			clearError: () => set({ error: null }),
			reset: () =>
				set({
					chats: [],
					currentChat: null,
					currentChatMessages: [],
					currentChatQuizzes: [],
					currentChatFlashcards: [],
					currentChatParsedDocuments: [],
					loading: false,
					error: null,
				}),
		}),
		{
			name: 'chat-store',
		}
	)
);
