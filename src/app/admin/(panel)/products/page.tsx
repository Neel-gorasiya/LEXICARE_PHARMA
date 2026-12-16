import Image from "next/image";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { row, rows } from "@/lib/db";
import { ButtonLink, buttonClass } from "@/components/ui";
import { Badge, PageTitle, Pager, param, productStatuses } from "../ui";
import { setProductStatus } from "./actions";

export const metadata = { title: "Products" };

const perPage = 30;
type Item = { id: number; slug: string; name: string; segment: string; category: string; form: string; moq: string; status: keyof typeof productStatuses; pictures: string; updated_at: string };

export default async function ProductsPage({ searchParams }: PageProps<"/admin/products">) {
  await requireAdmin();
  const sp = await searchParams;
  const q = param(sp.q);
  const segment = param(sp.segment);
  const category = param(sp.category);
  const status = param(sp.status) ?? "active";
  const page = Math.max(1, Number(param(sp.page)) || 1);

  const where: string[] = [];
  const args: (string | number)[] = [];
  if (q) {
    where.push("(p.name ILIKE ? OR p.slug ILIKE ? OR p.form ILIKE ? OR c.name ILIKE ? OR p.ingredients ILIKE ?)");
    args.push(...Array(5).fill(`%${q}%`));
  }
  if (segment) {
    where.push("p.segment = ?");
    args.push(segment);
  }
  if (category) {
    where.push("c.name = ?");
    args.push(category);
  }
  if (status === "active") where.push("p.status != 'archived'");
  else if (status !== "all") {
    where.push("p.status = ?");
    args.push(status);
  }
  const from = `FROM products p JOIN categories c ON c.id = p.category_id ${where.length ? `WHERE ${where.join(" AND ")}` : ""}`;

  const [{ n }, items, categories] = await Promise.all([
    row<{ n: number }>(`SELECT count(*) AS n ${from}`, args),
    rows<Item>(
      `SELECT p.id, p.slug, p.name, p.segment, c.name AS category, p.form, p.moq, p.status, p.pictures, p.updated_at ${from}
       ORDER BY p.position, p.id LIMIT ? OFFSET ?`,
      [...args, perPage, (page - 1) * perPage],
    ),
    rows<{ name: string }>("SELECT name FROM categories ORDER BY position, id"),
  ]);
  const total = Number(n);

  return (
    <>
      <PageTitle title="Products" lead={`${total} ${total === 1 ? "product" : "products"} match, in the order the website lists them.`}>
        <ButtonLink href="/admin/products/new">
          <Plus aria-hidden className="size-5" />
          Add product
        </ButtonLink>
      </PageTitle>

      <form role="search" className="mb-5 grid gap-3 rounded-ctl border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_11rem_14rem_11rem_auto]">
        <label className="relative">
          <span className="sr-only">Search products</span>
          <Search aria-hidden className="pointer-events-none absolute start-3.5 top-1/2 size-4.5 -translate-y-1/2 text-field" />
          <input name="q" defaultValue={q} placeholder="Name, ingredient, form…" className="field !ps-10" />
        </label>
        <label>
          <span className="sr-only">Range</span>
          <select name="segment" defaultValue={segment ?? ""} className="field">
            <option value="">All ranges</option>
            <option value="nutraceutical">Nutraceutical</option>
            <option value="ayurvedic">Ayurvedic</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Category</span>
          <select name="category" defaultValue={category ?? ""} className="field">
            <option value="">All categories</option>
            {categories.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Status</span>
          <select name="status" defaultValue={status} className="field">
            <option value="active">Not archived</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
            <option value="all">All</option>
          </select>
        </label>
        <button type="submit" className={buttonClass("outline")}>Filter</button>
      </form>

      <div className="relative overflow-x-auto rounded-ctl border border-line bg-white">
        <table className="w-full min-w-[54rem] text-left text-[0.9375rem]">
          <thead className="border-b border-line bg-mist/60 font-display text-ink">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Product</th>
              <th scope="col" className="px-4 py-3 font-semibold">Category</th>
              <th scope="col" className="px-4 py-3 font-semibold">MOQ</th>
              <th scope="col" className="px-4 py-3 font-semibold">Status</th>
              <th scope="col" className="px-4 py-3 font-semibold"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((p) => {
              const pic = (JSON.parse(p.pictures) as { image: { src: string } }[])[0];
              const next = p.status === "published" ? ["draft", "Unpublish"] : ["published", "Publish"];
              return (
                <tr key={p.id} className="hover:bg-mist/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="relative size-12 shrink-0 overflow-hidden rounded-ctl border border-line bg-white">
                        {pic && <Image src={pic.image.src} alt="" fill sizes="48px" className="object-contain" />}
                      </span>
                      <span className="min-w-0">
                        <Link href={`/admin/products/${p.id}`} className="block font-display font-semibold text-ink hover:text-brand">{p.name}</Link>
                        <span className="block text-[0.875rem] capitalize">{p.segment} · {p.form || "No dosage form"}</span>
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">{p.category}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{p.moq}</td>
                  <td className="px-4 py-3"><Badge status={p.status} label={productStatuses[p.status]} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1 whitespace-nowrap">
                      <Link href={`/admin/products/${p.id}`} className="inline-flex min-h-10 items-center rounded-ctl px-3 font-semibold text-brand hover:bg-mist">Edit</Link>
                      {p.status !== "archived" ? (
                        <>
                          <form action={setProductStatus.bind(null, p.id, next[0])}>
                            <button className="min-h-10 rounded-ctl px-3 font-semibold text-ink hover:bg-mist">{next[1]}</button>
                          </form>
                          <form action={setProductStatus.bind(null, p.id, "archived")}>
                            <button className="min-h-10 rounded-ctl px-3 font-semibold text-body hover:bg-mist">Archive</button>
                          </form>
                        </>
                      ) : (
                        <form action={setProductStatus.bind(null, p.id, "draft")}>
                          <button className="min-h-10 rounded-ctl px-3 font-semibold text-ink hover:bg-mist">Restore as draft</button>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {!items.length && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center">No products match these filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Pager page={page} pages={Math.ceil(total / perPage)} params={{ q, segment, category, status }} base="/admin/products" />
    </>
  );
}
