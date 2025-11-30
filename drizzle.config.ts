/* eslint-disable prettier/prettier */


import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    schema: './src/drizzle/db/schema.ts',
    out: '.src/drizzle/db/migrations/',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
});
