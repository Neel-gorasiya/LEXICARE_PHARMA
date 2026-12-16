import postgres from "postgres";
import { connectionOptions } from "./schema";

// The Supabase Postgres database (DATABASE_URL). Queries are written with ? placeholders, numbered here for Postgres.
// The tables are created by `npm run db:setup` (or `npm run db:copy`), not on every start.
type Args = readonly unknown[];

const g = globalThis as unknown as { lexicareDb?: postgres.Sql };
export const db = () => {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("Set DATABASE_URL to the Supabase database (see .env.example).");
  return (g.lexicareDb ??= postgres(url, connectionOptions(url)));
};

const numbered = (sql: string) => {
  let i = 0;
  return sql.replace(/\?/g, () => `$${++i}`);
};

export async function rows<T>(sql: string, args: Args = []) {
  return (await db().unsafe(numbered(sql), args as postgres.ParameterOrJSON<never>[])) as unknown as T[];
}
export async function row<T>(sql: string, args: Args = []) {
  return (await rows<T>(sql, args))[0];
}
/** For INSERT, UPDATE and DELETE. Add RETURNING to get rows back. */
export const run = rows<Record<string, unknown>>;
