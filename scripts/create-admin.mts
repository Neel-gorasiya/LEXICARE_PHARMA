// Creates an admin account, or sets a new password for an existing one. There is no public sign-up.
// Run: npm run admin:create   (asks for name, email and password; uses DATABASE_URL from .env.local)
import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import postgres from "postgres";
import { connectionOptions, schema } from "../src/lib/schema.ts";
import { hashPassword, passwordProblem } from "../src/lib/password.ts";

// ADMIN_EMAIL, ADMIN_NAME and ADMIN_PASSWORD may be set instead of typing (for example against a production database).
let muted = false;
const output = new Writable({ write: (chunk, enc, done) => (muted || stdout.write(chunk, enc), done()) });
const rl = createInterface({ input: stdin, output, terminal: stdin.isTTY });
const ask = async (q: string, env?: string, hide = false) => {
  if (env && process.env[env]) return process.env[env]!;
  stdout.write(q);
  muted = hide;
  const answer = await rl.question("");
  muted = false;
  if (hide) stdout.write("\n");
  return answer;
};

const email = (await ask("Admin email: ", "ADMIN_EMAIL")).trim().toLowerCase();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That is not an email address.");
const name = (await ask("Name shown in the portal: ", "ADMIN_NAME")).trim() || email;
const password = await ask("Password (at least 12 characters): ", "ADMIN_PASSWORD", true);
const problem = passwordProblem(password);
if (problem) throw new Error(problem);
if (!process.env.ADMIN_PASSWORD && (await ask("Password again: ", undefined, true)) !== password) throw new Error("The passwords do not match.");
rl.close();

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Set DATABASE_URL in .env.local.");
const sql = postgres(url, connectionOptions(url));
await sql.unsafe(schema).simple();
const hash = await hashPassword(password);
await sql`INSERT INTO admins (email, name, password_hash) VALUES (${email}, ${name}, ${hash})
  ON CONFLICT ((lower(email))) DO UPDATE SET name = excluded.name, password_hash = excluded.password_hash, failed_logins = 0, locked_until = NULL`;
// A new password signs out every open session of that admin.
await sql`DELETE FROM sessions WHERE admin_id = (SELECT id FROM admins WHERE lower(email) = ${email})`;
await sql.end();
console.log(`Admin ${email} is ready. Sign in at /admin/login.`);
