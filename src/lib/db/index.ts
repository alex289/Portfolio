import 'server-only';

import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';

import * as schema from './schema';

export function getDb() {
  const url = process.env.POSTGRES_URL;
  if (!url) throw new Error('Guestbook database is not configured');
  return drizzle(neon(url), { schema });
}
