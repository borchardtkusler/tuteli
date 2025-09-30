import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { databaseService } from '../../database/services/DatabaseService';
import { User, CreateUserData, UpdateUserData } from '../../database/models/User';
import { Folder } from '../../database/models/Folder';

interface UserStoreState {
	currentUser: User | null;
	users: User[];
	loading: boolean;
	error: string | null;
}

interface UserStoreActions {
	getCurrentUser: () => User | null;

	setCurrentUser: (user: User | null) => void;
	loadCurrentUser: (userId: string) => Promise<void>;
	createUser: (userData: CreateUserData) => Promise<User | null>;
	updateUser: (userId: string, userData: UpdateUserData) => Promise<User | null>;
	getUserDefaultFolder: (userId: string) => Promise<Folder | null>;
	setLoading: (loading: boolean) => void;
	setError: (error: string | null) => void;
	clearError: () => void;
	reset: () => void;
}

export type UserStore = UserStoreState & UserStoreActions;

export const useUserStore = create<UserStore>()(
	devtools(
		(set, get) => ({
			currentUser: null,
			users: [],
			loading: false,
			error: null,

			getCurrentUser: () => get().currentUser,

			setCurrentUser: (user: User | null) => set({ currentUser: user }),

			loadCurrentUser: async () => {
				set({ loading: true, error: null });
				try {
					const user = await databaseService.users.GetUnicUser();
					set({ currentUser: user, loading: false });
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error loading user',
						loading: false,
					});
				}
			},

			createUser: async (userData: CreateUserData) => {
				set({ loading: true, error: null });
				try {
					const user = await databaseService.users.create(userData);
					set({
						currentUser: user,
						users: [...get().users, user],
						loading: false,
					});
					console.log(user);
					return user;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error creating user',
						loading: false,
					});
					console.log(error);
					return null;
				}
			},

			updateUser: async (userId: string, userData: UpdateUserData) => {
				set({ loading: true, error: null });
				try {
					const updatedUser = await databaseService.users.updateUser(
						userId,
						userData
					);
					if (updatedUser) {
						set((state) => ({
							currentUser:
								state.currentUser?.id === userId
									? updatedUser
									: state.currentUser,
							users: state.users.map((user) =>
								user.id === userId
									? updatedUser
									: user
							),
							loading: false,
						}));
					}
					return updatedUser;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error updating user',
						loading: false,
					});
					return null;
				}
			},

			getUserDefaultFolder: async (userId: string) => {
				try {
					const defaultFolder =
						await databaseService.folders.getOrCreateDefault(
							userId
						);
					return defaultFolder;
				} catch (error) {
					set({
						error:
							error instanceof Error
								? error.message
								: 'Error getting default folder',
					});
					return null;
				}
			},

			setLoading: (loading: boolean) => set({ loading }),
			setError: (error: string | null) => set({ error }),
			clearError: () => set({ error: null }),
			reset: () =>
				set({ currentUser: null, users: [], loading: false, error: null }),
		}),
		{
			name: 'user-store',
		}
	)
);
