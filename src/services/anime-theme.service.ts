import { eq } from "drizzle-orm";
import { animeThemes } from "@/db/anime-theme";
import { db } from "@/db/client/client";
import { AnimeTheme } from "@/types/anime-theme";

async function getActiveTheme() {
    const response = await db.select().from(animeThemes)
    .where(eq(animeThemes.isActive, true)).get()

    //const animeTheme: AnimeTheme = response
    return response
}

export const animeThemeService = { 
    getActiveTheme
} 