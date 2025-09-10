import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { databaseService } from '../../database/services/DatabaseService';
import { Folder, CreateFolderData, UpdateFolderData } from '../../database/models/Folder';

interface FolderStoreState {
  folders: Folder[];
  loading: boolean;
  error: string | null;
}

interface FolderStoreActions {
  getFolders: () => Folder[];
  getFolderById: (id: string) => Folder | undefined;
  getFoldersByUserId: (userId: string) => Folder[];
  
  loadFoldersByUserId: (userId: string) => Promise<void>;
  createFolder: (folderData: CreateFolderData) => Promise<Folder | null>;
  updateFolder: (folderId: string, folderData: UpdateFolderData) => Promise<Folder | null>;
  deleteFolder: (folderId: string) => Promise<boolean>;
  
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
}

export type FolderStore = FolderStoreState & FolderStoreActions;

export const useFolderStore = create<FolderStore>()(
  devtools(
    (set, get) => ({
      folders: [],
      loading: false,
      error: null,

      getFolders: () => get().folders,
      getFolderById: (id: string) => get().folders.find(folder => folder.id === id),
      getFoldersByUserId: (userId: string) => get().folders.filter(folder => folder.userId === userId),

      loadFoldersByUserId: async (userId: string) => {
        set({ loading: true, error: null });
        try {
          const folders = await databaseService.folders.findByUserId(userId);
          set({ folders, loading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Error loading user folders',
            loading: false 
          });
        }
      },

      createFolder: async (folderData: CreateFolderData) => {
        set({ loading: true, error: null });
        try {
          const folder = await databaseService.folders.create(folderData);
          if (folder) {
            set((state) => ({
              folders: [...state.folders, folder],
              loading: false
            }));
          }
          return folder;
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Error creating folder',
            loading: false 
          });
          return null;
        }
      },

      updateFolder: async (folderId: string, folderData: UpdateFolderData) => {
        set({ loading: true, error: null });
        try {
          const updatedFolder = await databaseService.folders.update(folderId, folderData);
          if (updatedFolder) {
            set((state) => ({
              folders: state.folders.map(folder => 
                folder.id === folderId ? updatedFolder : folder
              ),
              loading: false
            }));
          }
          return updatedFolder;
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Error updating folder',
            loading: false 
          });
          return null;
        }
      },

      deleteFolder: async (folderId: string) => {
        set({ loading: true, error: null });
        try {
          const success = await databaseService.folders.delete(folderId);
          if (success) {
            set((state) => ({
              folders: state.folders.filter(folder => folder.id !== folderId),
              loading: false
            }));
          }
          return success;
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Error deleting folder',
            loading: false 
          });
          return false;
        }
      },

      setLoading: (loading: boolean) => set({ loading }),
      setError: (error: string | null) => set({ error }),
      clearError: () => set({ error: null }),
      reset: () => set({ folders: [], loading: false, error: null }),
    }),
    {
      name: 'folder-store',
    }
  )
);

