"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { run } from "@/lib/db";

const statuses = ["new", "contacted", "in_progress", "completed", "closed"];

export async function setEnquiryStatus(id: number, form: FormData) {
  await requireAdmin();
  const status = String(form.get("status") ?? "");
  if (!statuses.includes(status)) return;
  await run("UPDATE enquiries SET status = ?, updated_at = now() WHERE id = ?", [status, id]);
  revalidatePath("/admin", "layout");
}

export async function addNote(id: number, _: string | null, form: FormData): Promise<string | null> {
  const admin = await requireAdmin();
  const body = String(form.get("note") ?? "").replace(/[\u0000-\u0009\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, 4000);
  if (!body) return "Write the note first.";
  await run("INSERT INTO enquiry_notes (enquiry_id, admin_id, body) SELECT id, ?, ? FROM enquiries WHERE id = ?", [admin.id, body, id]);
  await run("UPDATE enquiries SET updated_at = now() WHERE id = ?", [id]);
  revalidatePath(`/admin/enquiries/${id}`);
  return null;
}
