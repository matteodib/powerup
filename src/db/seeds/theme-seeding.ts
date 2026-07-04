import { ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";
import { animeThemes } from "../anime-theme";
import { Seeder } from "./interface/seeding-interface";
import { animeThemeEnum } from "@/enums/anime-theme.enum";


async function seed(db: ExpoSQLiteDatabase) {

    return await db.insert(animeThemes).values(
        [
            {id: 1, name: "Dragon Ball Z", isActive: true, code: animeThemeEnum[0]},
            {id: 2, name: "One Piece", isActive: false, code: animeThemeEnum[1]}
        ]
    ).onConflictDoNothing();
}

const animeThemeSeeder: Seeder = { seed }
export default animeThemeSeeder