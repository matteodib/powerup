import { animeThemeEnum } from "@/enums/anime-theme.enum";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const animeThemes = sqliteTable("anime_themes", {
    id: integer().primaryKey(),
    code: text({enum: animeThemeEnum}).notNull(),
    name: text().notNull(),
    isActive: integer({mode: "boolean"}).notNull().default(false)
});