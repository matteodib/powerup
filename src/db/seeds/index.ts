import { ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";
import animeThemeSeeder from "./theme-seeding";

export default async function seedAll(db: ExpoSQLiteDatabase) {
    const seeders = [animeThemeSeeder]

    for(const seeder of seeders) {
        await seeder.seed(db)
    }
}