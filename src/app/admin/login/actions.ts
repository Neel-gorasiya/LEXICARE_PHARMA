"use server";

import { redirect } from "next/navigation";
import { row, run } from "@/lib/db";
import { startSession } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";

// Checked against when the email is unknown, so a wrong email takes as long as a wrong password.
let dummy: Promise<string> | undefined;
const failed = "The email or password is not right. After 5 failed attempts the account is locked for 15 minutes.";

export async function login(_: string | null, form: FormData): Promise<string | null> {
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 254);
  const password = String(form.get("password") ?? "").slice(0, 200);
  if (!email || !password) return "Enter your email and password.";

  const admin = await row<{ id: number; password_hash: string; locked: boolean }>(
    "SELECT id, password_hash, coalesce(locked_until > now(), false) AS locked FROM admins WHERE lower(email) = ?",
    [email],
  );
  if (!admin) {
    await verifyPassword(password, await (dummy ??= hashPassword("not a real password")));
    return failed;
  }
  if (admin.locked) return failed;
  if (!(await verifyPassword(password, admin.password_hash))) {
    await run(
      `UPDATE admins SET failed_logins = failed_logins + 1,
       locked_until = CASE WHEN failed_logins + 1 >= 5 THEN now() + interval '15 minutes' END WHERE id = ?`,
      [admin.id],
    );
    return failed;
  }
  await run("UPDATE admins SET failed_logins = 0, locked_until = NULL, last_login_at = now() WHERE id = ?", [admin.id]);
  await startSession(Number(admin.id));
  redirect("/admin/dashboard");
}
