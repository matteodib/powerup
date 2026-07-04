import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const userTable = sqliteTable('users', {
    //set id to default one to avoid multiple users (for now)
    id: integer().primaryKey().default(1),
    name: text().notNull(),
    lastLoginDay: integer({ mode: "timestamp" }),
    enabledNotification: integer({ mode: "boolean" })
});
