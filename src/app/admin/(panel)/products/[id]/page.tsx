import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck, ExternalLink } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { row, rows } from "@/lib/db";
import { productPath } from "@/lib/products";
import type { SegmentSlug } from "@/lib/catalogue";
import { Badge, PageTitle, formatDate, productStatuses } from "../../ui";
import { ProductForm } from "../product-form";
import { Pictures, type PictureValue } from "../pictures";

export const metadata = { title: "Edit product" };

type Product = Record<"name" | "slug" | "segment" | "category" | "form" | "moq" | "about" | "ingredients" | "specification" | "trade" | "questions" | "pictures" | "updated_at", string> & { id: number; status: keyof typeof productStatuses };

export default async function EditProductPage({ params, searchParams }: PageProps<"/admin/products/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  const [p, categories] = await Promise.all([
    row<Product>("SELECT p.*, c.name AS category FROM products p JOIN categories c ON c.id = p.category_id WHERE p.id = ?", [id]),
    rows<{ name: string }>("SELECT name FROM categories ORDER BY position, id"),
  ]);
  if (!p) notFound();
  const created = (await searchParams).created;

  return (
    <>
      <Link href="/admin/products" className="inline-flex min-h-11 items-center font-semibold text-brand hover:underline">← All products</Link>
      <PageTitle
        title={p.name}
        lead={
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Badge status={p.status} label={productStatuses[p.status]} />
            <span>Last changed {formatDate(p.updated_at)}</span>
          </span>
        }
      >
        {p.status === "published" && (
          <a href={productPath({ segment: p.segment as SegmentSlug, slug: p.slug })} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:underline">
            <ExternalLink aria-hidden className="size-4.5" />
            View on website
          </a>
        )}
      </PageTitle>
      {created && (
        <p role="status" className="mb-6 flex items-center gap-2 rounded-ctl border-s-4 border-brand bg-mist-deep p-4 font-semibold text-ink">
          <CircleCheck aria-hidden className="size-5 text-brand" />
          Product created. Add its pictures below{p.status === "published" ? "." : ", then set it to Published when it is ready."}
        </p>
      )}
      <div className="grid gap-6 xl:grid-cols-[1fr_22rem] xl:items-start">
        <div className="xl:order-2 xl:sticky xl:top-6">
          <Pictures productId={id} pictures={JSON.parse(p.pictures) as PictureValue[]} />
        </div>
        <ProductForm
          categories={categories.map((c) => c.name)}
          product={{
            id,
            name: p.name,
            slug: p.slug,
            segment: p.segment,
            category: p.category,
            form: p.form,
            moq: p.moq,
            status: p.status,
            about: p.about ?? "",
            ingredients: JSON.parse(p.ingredients),
            specification: JSON.parse(p.specification),
            trade: JSON.parse(p.trade),
            questions: JSON.parse(p.questions),
          }}
        />
      </div>
    </>
  );
}
