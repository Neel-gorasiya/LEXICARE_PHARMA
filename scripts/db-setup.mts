// Creates the tables and copies the original catalogue (src/data) into the database.
// Safe to run again: a product whose slug is already there is left exactly as the admin last saved it.
// Run: npm run db:setup   (uses DATABASE_URL from .env.local)
import { readFileSync } from "node:fs";
import postgres from "postgres";
import { connectionOptions, schema } from "../src/lib/schema.ts";

type Seed = {
  slug: string; name: string; segment: string; category: string; form: string; moq: string; about?: string;
  ingredients?: string[]; specification: unknown[]; trade: unknown[]; questions?: unknown[]; pictures: unknown[]; source: string;
};

const read = (file: string) => JSON.parse(readFileSync(new URL(`../src/data/${file}`, import.meta.url), "utf8"));
const data = read("products.json") as { categories: string[]; products: Seed[] };
const all: Seed[] = [...read("first-five.json"), ...data.products];

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE_URL in .env.local.");
const sql = postgres(url, connectionOptions(url));
await sql.unsafe(schema).simple();

const [{ n: before }] = await sql`SELECT count(*) AS n FROM products`;
await sql.begin(async (tx) => {
  for (const [i, name] of data.categories.entries()) await tx`INSERT INTO categories (name, position) VALUES (${name}, ${i}) ON CONFLICT DO NOTHING`;
  for (const [i, p] of all.entries()) {
    await tx`INSERT INTO products
      (slug, name, segment, category_id, form, moq, about, ingredients, specification, trade, questions, pictures, source, status, position)
      VALUES (${p.slug}, ${p.name}, ${p.segment}, (SELECT id FROM categories WHERE lower(name) = lower(${p.category})), ${p.form}, ${p.moq},
        ${p.about ?? null}, ${JSON.stringify(p.ingredients ?? [])}, ${JSON.stringify(p.specification)}, ${JSON.stringify(p.trade)},
        ${JSON.stringify(p.questions ?? [])}, ${JSON.stringify(p.pictures)}, ${p.source}, 'published', ${i})
      ON CONFLICT (slug) DO NOTHING`;
  }
});
const count = await sql`SELECT segment, count(*) AS n FROM products GROUP BY segment ORDER BY segment`;
const after = count.reduce((s, r) => s + Number(r.n), 0);
console.log(`Source records: ${all.length}. Added now: ${after - Number(before)}. In database: ${after}`, count.map((r) => `${r.segment} ${r.n}`).join(", "));
await sql.end();
if (after < all.length) throw new Error("Some source products are missing from the database.");
