// Copies the old local SQLite database (.data/lexicare.db) into the Supabase Postgres database, keeping every id.
// It only writes to an empty database and never deletes or overwrites anything: if the target already has
// data in any table, it stops. Run once:  npm run db:copy   (DATABASE_URL from .env.local)
import { createClient } from "@libsql/client";
import postgres from "postgres";
import { connectionOptions, schema, tables } from "../src/lib/schema.ts";

const source = createClient({ url: process.env.SOURCE_DATABASE_URL || "file:.data/lexicare.db" });
const url = process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE_URL in .env.local to the Supabase database.");
const sql = postgres(url, connectionOptions(url));
await sql.unsafe(schema).simple();

const count = async (t: string) => Number((await sql.unsafe(`SELECT count(*) AS n FROM ${t}`))[0].n);
for (const t of tables) if (await count(t)) throw new Error(`Supabase already has rows in ${t}. Nothing was copied.`);

// SQLite kept times as "YYYY-MM-DD HH:MM:SS" in UTC and pictures as raw bytes.
const value = (column: string, v: unknown) =>
  typeof v === "string" && /_(at|until)$/.test(column) ? v.replace(" ", "T") + "Z" : v instanceof ArrayBuffer ? Buffer.from(v) : v;

await sql.begin(async (tx) => {
  for (const t of tables) {
    const { columns, rows } = await source.execute(`SELECT * FROM ${t} ORDER BY id`);
    for (const r of rows) {
      await tx.unsafe(
        `INSERT INTO ${t} (${columns.join(", ")}) VALUES (${columns.map((_, i) => `$${i + 1}`).join(", ")})`,
        columns.map((c) => value(c, r[c])) as postgres.ParameterOrJSON<never>[],
      );
    }
    // New rows continue after the copied ids.
    await tx.unsafe(`SELECT setval(pg_get_serial_sequence('${t}', 'id'), coalesce(max(id), 0) + 1, false) FROM ${t}`);
  }
});

for (const t of tables) {
  const a = Number((await source.execute(`SELECT count(*) n FROM ${t}`)).rows[0].n);
  const b = await count(t);
  console.log(`${t}: ${a} in SQLite, ${b} in Supabase${a === b ? "" : "  <-- MISMATCH"}`);
  if (a !== b) process.exitCode = 1;
}
await sql.end();
