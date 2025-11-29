/* eslint-disable prettier/prettier */
import { text } from "drizzle-orm/pg-core";
import { timestamp } from "drizzle-orm/pg-core";
import { pgEnum } from "drizzle-orm/pg-core";
import { uuid } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";

export const userRole = pgEnum('userRole', ['guest', 'user', 'admin'])

export const userTable = pgTable('users', {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    email: text().notNull().unique(),
    password: text().notNull(),
    role: userRole().default('user').notNull(),
    timestamp: timestamp().defaultNow().notNull()
});

