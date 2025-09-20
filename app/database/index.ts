import migrations from './migrations/migrations'; 
import { openDatabaseSync } from 'expo-sqlite';
import { drizzle } from 'drizzle-orm/expo-sqlite';
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';

const expoDb = openDatabaseSync('app-fresh.db');

export const db = drizzle(expoDb);

export const useDbMigration = () => {
    const { success, error } = useMigrations(db, migrations);

    if (error)
        console.error("Error loading migrations. Message: " + error.message);

    if (success)
        console.log("Migrations loaded successfully.");

    return { success, error };
}