import { defineConfig } from '@prisma/config';
import dotenv from 'dotenv';

dotenv.config({ path: './.env' });

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL,
  },
  migrations: {
    seed: 'bun ./prisma/seed.ts',
  },
});