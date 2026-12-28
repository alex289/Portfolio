import dotenv from 'dotenv';
import { defineConfig } from 'drizzle-kit';

dotenv.config({ path: '.env.local' });

export default defineConfig({
  schema: './src/lib/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.POSTGRES_URL as string,
  },
  // v1 manages every schema by default; stay limited to `public`.
  schemaFilter: ['public'],
  tablesFilter: ['portfolio_*'],
});
