import type { MetadataRoute } from "next";
import { company } from "@/lib/company";
import { segmentList } from "@/lib/catalogue";
import { getCatalogue, productPath } from "@/lib/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getCatalogue();
  const paths = ["", "/about", "/products", "/manufacturing", "/certification", "/global-presence", "/careers", "/contact"];
  return [...paths, ...segmentList.map((s) => `/products/${s.slug}`), ...products.map(productPath)].map((p) => ({ url: company.url + p }));
}
