import 'server-only';

import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';

export function getDb() {
  const url = process.env.POSTGRES_URL;
  if (!url) throw new Error('Guestbook database is not configured');
  return drizzle({ client: neon(url) });
}
