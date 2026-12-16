import { readFileSync } from 'node:fs';
import { neon } from '@neondatabase/serverless';

const envText = readFileSync('.env', 'utf8');
const dbLine = envText.split(/\r?\n/).find((line) => line.startsWith('DATABASE_URL='));
const databaseUrl = dbLine?.slice('DATABASE_URL='.length).trim().replace(/^['"]|['"]$/g, '');
if (!databaseUrl) throw new Error('DATABASE_URL is missing from .env');
const sql = neon(databaseUrl);

await sql.query(`CREATE TABLE IF NOT EXISTS site_content (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
)`);
await sql.query(`CREATE TABLE IF NOT EXISTS blog_posts (
  slug text PRIMARY KEY,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  cover_image text,
  status text NOT NULL DEFAULT 'draft',
  published_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
)`);
console.log('Neon content tables are ready.');
