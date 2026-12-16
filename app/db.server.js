import "dotenv/config";
import { neon } from "@neondatabase/serverless";

/** Připojení k databázi Neon (adresa je v souboru .env). */
const sql = neon(process.env.DATABASE_URL);

/** Vrátí všechny články, nejnovější první. */
export function getPosts() {
  return sql`SELECT * FROM posts ORDER BY id DESC`;
}

/** Vrátí jeden článek podle id, nebo undefined. */
export async function getPost(id) {
  if (isNaN(Number(id))) return undefined;
  const rows = await sql`SELECT * FROM posts WHERE id = ${id}`;
  return rows[0];
}