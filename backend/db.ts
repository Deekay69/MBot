
import { Pool } from 'pg';

// Neon provides a connection string. Use pool for better performance in Express.
export const db = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: true
});
