import { createHash, randomBytes } from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { row, run } from "./db";

// Sessions: a random token in an HttpOnly cookie scoped to /admin; the database keeps only its SHA-256.
export const sessionCookie = "lexicare_admin";
const hours = 12;
const digest = (token: string) => createHash("sha256").update(token).digest("hex");

export type Admin = { id: number; email: string; name: string };

export async function startSession(adminId: number) {
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + hours * 3600_000);
  await run("DELETE FROM sessions WHERE expires_at < now()");
  await run("INSERT INTO sessions (id, admin_id, expires_at) VALUES (?, ?, ?::timestamptz)", [digest(token), adminId, expires.toISOString()]);
  (await cookies()).set(sessionCookie, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    expires,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(sessionCookie)?.value;
  if (token) await run("DELETE FROM sessions WHERE id = ?", [digest(token)]);
  jar.delete({ name: sessionCookie, path: "/admin" });
}

/** The signed-in admin, checked against the database on every request. */
export const getAdmin = cache(async (): Promise<Admin | null> => {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token || token.length > 100) return null;
  const a = await row<Admin>(
    `SELECT a.id, a.email, a.name FROM sessions s JOIN admins a ON a.id = s.admin_id
     WHERE s.id = ? AND s.expires_at > now()`,
    [digest(token)],
  );
  return a ? { id: Number(a.id), email: a.email, name: a.name } : null;
});

/** Call first in every admin page and every admin Server Action. */
export async function requireAdmin() {
  return (await getAdmin()) ?? redirect("/admin/login");
}
