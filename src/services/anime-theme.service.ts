import { eq } from "drizzle-orm";
import { animeThemes } from "@/db/anime-theme";
import { db } from "@/db/client/client";

function getActiveTheme() {
    //utilizzo il limit 1 finchè non esiste un metodo
    //da poter utilizzare con useLiveQuery per ottenere un singolo elemento
    //.get() non va bene
    const response = db.select().from(animeThemes)
    .where(eq(animeThemes.isActive, true)).limit(1)

    //const animeTheme: AnimeTheme = response
    return response
}

export const animeThemeService = { 
    getActiveTheme
} 