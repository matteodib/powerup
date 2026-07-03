import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const animeThemes = sqliteTable("anime_themes", {
    id: integer().primaryKey(),
    name: text(),
    isActive: integer({mode: "boolean"}).default(false)
});