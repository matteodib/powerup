import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';

export const expoSyncDb = openDatabaseSync('powerup.db')
export const db = drizzle(expoSyncDb)