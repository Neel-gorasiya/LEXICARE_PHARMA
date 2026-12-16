"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import sharp, { type OutputInfo } from "sharp";
import { requireAdmin } from "@/lib/auth";
import { row, run } from "@/lib/db";
import { specials, type Pair } from "./fields";

type Picture = { image: { src: string; width: number; height: number }; alt: string; fit: string };
export type SaveState = { ok?: boolean; message?: string; errors?: Record<string, string> } | null;

const segments = ["nutraceutical", "ayurvedic"];
const statuses = ["published", "draft", "archived"];

// Strip control characters (keeping line breaks), trim, and cap the length.
const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u0009\u000b\u000c\u000e-\u001f\u007f]/g, "").replace(/\r\n?/g, "\n").trim().slice(0, max) : "";

const pairs = (form: FormData, name: string, max = 60): Pair[] => {
  const terms = form.getAll(`${name}_term`), values = form.getAll(`${name}_value`);
  return terms
    .map((t, i): Pair => [clean(t, 120), clean(values[i] ?? null, 2000)])
    .filter(([t, v]) => t && v)
    .slice(0, max);
};

/** Put `term` back where it stood in the stored rows, so the public table keeps its order. */
function place(list: Pair[], before: Pair[], term: string, value: string) {
  if (!value) return list;
  const at = before.findIndex(([t]) => t === term);
  const i = at < 0 ? list.length : Math.min(at, list.length);
  return [...list.slice(0, i), [term, value] as Pair, ...list.slice(i)];
}

const refresh = (id?: number) => {
  revalidatePath("/", "layout"); // every public page shows products (header search, catalogue, product pages)
  if (id) revalidatePath(`/admin/products/${id}`);
};

export async function saveProduct(id: number | null, _: SaveState, form: FormData): Promise<SaveState> {
  await requireAdmin();
  const errors: Record<string, string> = {};
  const name = clean(form.get("name"), 200);
  const slug = clean(form.get("slug"), 120).toLowerCase();
  const segment = clean(form.get("segment"), 20);
  const category = clean(form.get("category"), 100).replace(/\s+/g, " ");
  const status = clean(form.get("status"), 20);
  const value = (k: keyof typeof specials) => clean(form.get(k), 200);

  if (name.length < 2) errors.name = "Enter the product name.";
  if (!id && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.slug = "Use lower-case letters, digits and single hyphens, such as vitamin-c-tablets.";
  if (!segments.includes(segment)) errors.segment = "Choose a range.";
  if (category.length < 2) errors.category = "Choose or type a category.";
  if (!statuses.includes(status)) errors.status = "Choose a status.";
  if (!value("moq")) errors.moq = "Enter the minimum order quantity, such as 5000 boxes.";
  if (!id && !errors.slug && (await row("SELECT 1 FROM products WHERE slug = ?", [slug]))) errors.slug = "Another product already uses this web address.";
  if (Object.keys(errors).length) return { errors, message: "Check the highlighted fields." };

  const before = id
    ? await row<{ specification: string; trade: string }>("SELECT specification, trade FROM products WHERE id = ?", [id])
    : { specification: "[]", trade: "[]" };
  if (!before) return { message: "This product no longer exists." };
  const tables = { specification: pairs(form, "specification"), trade: pairs(form, "trade") };
  const old = { specification: JSON.parse(before.specification) as Pair[], trade: JSON.parse(before.trade) as Pair[] };
  for (const [key, [table, term]] of Object.entries(specials).sort(
    ([, [ta, a]], [, [tb, b]]) => old[ta].findIndex(([t]) => t === a) - old[tb].findIndex(([t]) => t === b),
  )) {
    tables[table] = place(tables[table].filter(([t]) => t !== term), old[table], term, value(key as keyof typeof specials));
  }

  const ingredients = clean(form.get("ingredients"), 8000).split("\n").map((l) => l.trim().slice(0, 200)).filter(Boolean).slice(0, 80);
  const questions = pairs(form, "question", 30);
  await run("INSERT INTO categories (name, position) VALUES (?, (SELECT coalesce(max(position), 0) + 1 FROM categories)) ON CONFLICT DO NOTHING", [category]);
  const fields = [
    name, segment, category, clean(form.get("form"), 100), value("moq"), clean(form.get("about"), 12000) || null,
    JSON.stringify(ingredients), JSON.stringify(tables.specification), JSON.stringify(tables.trade), JSON.stringify(questions), status,
  ];
  const set = `name = ?, segment = ?, category_id = (SELECT id FROM categories WHERE lower(name) = lower(?)), form = ?, moq = ?, about = ?,
    ingredients = ?, specification = ?, trade = ?, questions = ?, status = ?`;

  if (id) {
    await run(`UPDATE products SET ${set}, updated_at = now() WHERE id = ?`, [...fields, id]);
    refresh(id);
    return { ok: true, message: status === "published" ? "Saved. The website now shows these changes." : "Saved. This product is not shown on the website." };
  }
  const [created] = await run(
    `INSERT INTO products (slug, position, name, segment, category_id, form, moq, about, ingredients, specification, trade, questions, status)
     VALUES (?, (SELECT coalesce(max(position), 0) + 1 FROM products), ?, ?, (SELECT id FROM categories WHERE lower(name) = lower(?)), ?, ?, ?, ?, ?, ?, ?, ?)
     RETURNING id`,
    [slug, ...fields],
  );
  refresh();
  redirect(`/admin/products/${created.id}?created=1`);
}

export async function setProductStatus(id: number, status: string) {
  await requireAdmin();
  if (!statuses.includes(status)) return;
  await run("UPDATE products SET status = ?, updated_at = now() WHERE id = ?", [status, id]);
  refresh(id);
}

// ---- Pictures. Uploads are re-encoded (which also drops camera metadata) and kept in the media table.
const maxBytes = 4.4 * 1024 * 1024; // under Vercel's 4.5 MB request cap; the browser scales larger pictures down first
const fits = ["object-contain bg-white", "object-cover"];

async function pictures(id: number) {
  const p = await row<{ pictures: string; name: string }>("SELECT pictures, name FROM products WHERE id = ?", [id]);
  if (!p) throw new Error("Product not found");
  return { list: JSON.parse(p.pictures) as Picture[], name: p.name };
}
const savePictures = async (id: number, list: Picture[]) => {
  await run("UPDATE products SET pictures = ?, updated_at = now() WHERE id = ?", [JSON.stringify(list), id]);
  refresh(id);
};

export async function uploadPicture(id: number, slot: number | null, form: FormData): Promise<string | null> {
  await requireAdmin();
  const file = form.get("file");
  if (!(file instanceof File) || !file.size) return "Choose a picture.";
  if (file.size > maxBytes) return "The picture is too large. Choose it again so it is scaled down first.";
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return "Use a JPG, PNG or WebP picture.";
  let out: { data: Buffer; info: OutputInfo };
  try {
    out = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 40_000_000 })
      .rotate()
      .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 85, mozjpeg: true })
      .toBuffer({ resolveWithObject: true });
  } catch {
    return "This file could not be read as a picture.";
  }
  const [media] = await run("INSERT INTO media (mime, bytes, width, height) VALUES ('image/jpeg', ?, ?, ?) RETURNING id", [out.data, out.info.width, out.info.height]);
  const { list, name } = await pictures(id);
  const image = { src: `/media/${media.id}`, width: out.info.width, height: out.info.height };
  if (slot !== null && list[slot]) list[slot] = { ...list[slot], image, fit: fits[0] };
  else list.push({ image, alt: clean(form.get("alt"), 200) || `${name}, picture ${list.length + 1}`, fit: fits[0] });
  await savePictures(id, list);
  return null;
}

export async function updatePicture(id: number, slot: number, form: FormData) {
  await requireAdmin();
  const { list } = await pictures(id);
  if (!list[slot]) return;
  const alt = clean(form.get("alt"), 200);
  const fit = clean(form.get("fit"), 60);
  if (alt) list[slot].alt = alt;
  if (fits.includes(fit)) list[slot].fit = fit;
  await savePictures(id, list);
}

export async function movePicture(id: number, slot: number) {
  await requireAdmin();
  const { list } = await pictures(id);
  if (!list[slot]) return;
  await savePictures(id, [list[slot], ...list.filter((_, i) => i !== slot)]);
}

// Takes the picture off the product. The file stays in the media table, so nothing uploaded is ever lost.
export async function removePicture(id: number, slot: number) {
  await requireAdmin();
  const { list } = await pictures(id);
  await savePictures(id, list.filter((_, i) => i !== slot));
}
