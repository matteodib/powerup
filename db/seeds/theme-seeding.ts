import { ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";
import { animeThemes } from "../anime-theme";
import { Seeder } from "./interface/seeding-interface";


async function seed(db: ExpoSQLiteDatabase) {

    return await db.insert(animeThemes).values(
        [
            {id: 1, name: "Dragon Ball Z", isActive: true},
            {id: 2, name: "One Piece", isActive: false}
        ]
    ).onConflictDoNothing();
}

const animeThemeSeeder: Seeder = { seed }
export default animeThemeSeeder