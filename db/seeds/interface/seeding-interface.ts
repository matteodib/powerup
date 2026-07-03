import { ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";
import { SQLiteRunResult } from "expo-sqlite";

export interface Seeder {

    seed: (db: ExpoSQLiteDatabase) => Promise<SQLiteRunResult>
}