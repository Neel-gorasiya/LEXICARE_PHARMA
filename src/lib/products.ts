import { cache } from "react";
import type { ProductRecord, SegmentSlug } from "./catalogue";
import { rows } from "./db";

// The catalogue lives in the database (seeded from src/data by `npm run db:setup`). Only published products are public.
// Admin changes call revalidatePath("/", "layout"), so the prerendered pages pick them up.
type Row = Record<"slug" | "name" | "segment" | "category" | "form" | "moq" | "about" | "ingredients" | "specification" | "trade" | "questions" | "pictures" | "source", string>;

const toRecord = (r: Row): ProductRecord => {
  const ingredients = JSON.parse(r.ingredients) as string[];
  const questions = JSON.parse(r.questions) as [string, string][];
  return {
    slug: r.slug,
    name: r.name,
    segment: r.segment as SegmentSlug,
    category: r.category,
    form: r.form,
    moq: r.moq,
    pictures: JSON.parse(r.pictures),
    ...(r.about ? { about: r.about } : {}),
    ...(ingredients.length ? { ingredients } : {}),
    specification: JSON.parse(r.specification),
    trade: JSON.parse(r.trade),
    ...(questions.length ? { questions } : {}),
    source: r.source ?? "",
  };
};

export const getCatalogue = cache(async () => {
  const [products, categories] = await Promise.all([
    rows<Row>(
      `SELECT p.*, c.name AS category FROM products p JOIN categories c ON c.id = p.category_id
       WHERE p.status = 'published' ORDER BY p.position, p.id`,
    ),
    rows<{ name: string }>("SELECT name FROM categories ORDER BY position, id"),
  ]);
  return { products: products.map(toRecord), categories: categories.map((c) => c.name) };
});

export const productsIn = (products: ProductRecord[], segment: SegmentSlug) => products.filter((p) => p.segment === segment);
export const productPath = (p: Pick<ProductRecord, "segment" | "slug">) => `/products/${p.segment}/${p.slug}`;
