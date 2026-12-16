import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { rows } from "@/lib/db";
import { PageTitle } from "../../ui";
import { ProductForm } from "../product-form";

export const metadata = { title: "Add product" };

export default async function NewProductPage() {
  await requireAdmin();
  const categories = (await rows<{ name: string }>("SELECT name FROM categories ORDER BY position, id")).map((c) => c.name);
  return (
    <>
      <Link href="/admin/products" className="inline-flex min-h-11 items-center font-semibold text-brand hover:underline">← All products</Link>
      <PageTitle title="Add product" lead="Starts as a draft. Add pictures after creating it, then publish." />
      <ProductForm
        categories={categories}
        product={{
          id: null, name: "", slug: "", segment: "nutraceutical", category: "", form: "", moq: "", status: "draft",
          about: "", ingredients: [], specification: [], trade: [["Packaging", "As per buyer's requirement"]], questions: [],
        }}
      />
    </>
  );
}
