"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { row, run } from "./db";

// The public forms (contact inquiry, product enquiry, call back, requirement / quote) save here. Checked again on the server:
// the browser checks are only for the visitor's convenience.
const kinds = ["general", "enquiry", "callback", "quote"] as const;
type Kind = (typeof kinds)[number];
const limits = { name: 120, company: 160, email: 254, phone: 40, country: 80, product: 200, subject: 200, message: 5000, quantity: 60, best_time: 120 };
type Key = keyof typeof limits;
const required: Record<Kind, Key[]> = {
  general: ["name", "email", "subject", "message"],
  enquiry: ["name", "email", "product", "message"],
  callback: ["name", "phone", "product"],
  quote: ["phone", "product", "quantity"],
};

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0009\u000b\u000c\u000e-\u001f\u007f]/g, "").replace(/\r\n?/g, "\n").trim().slice(0, max) : "";

export async function submitEnquiry(input: Record<string, unknown>): Promise<boolean> {
  const kind = input.kind as Kind;
  if (!kinds.includes(kind)) return false;
  if (clean(input.website, 200)) return true; // the hidden trap field: a bot filled it, so pretend it worked and save nothing
  const v = Object.fromEntries(Object.entries(limits).map(([k, max]) => [k, clean(input[k], max)])) as Record<Key, string>;
  if (required[kind].some((k) => !v[k])) return false;
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return false;
  if (v.phone && !/^[0-9+ \-()]{6,40}$/.test(v.phone)) return false;
  // At most 5 posts per sender in 10 minutes. Only a hash of the address is kept, for a day.
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? h.get("x-real-ip") ?? "").split(",")[0].trim();
  const sender = createHash("sha256").update(`lexicare-form:${ip}`).digest("hex");
  await run("DELETE FROM form_posts WHERE created_at < now() - interval '1 day'");
  const { n } = await row<{ n: number }>("SELECT count(*) AS n FROM form_posts WHERE sender = ? AND created_at > now() - interval '10 minutes'", [sender]);
  if (Number(n) >= 5) return false;
  await run("INSERT INTO form_posts (sender) VALUES (?)", [sender]);
  await run(
    `INSERT INTO enquiries (kind, name, company, email, phone, country, product, subject, message, quantity, best_time)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [kind, ...(Object.keys(limits) as Key[]).map((k) => v[k] || null)],
  );
  return true;
}
