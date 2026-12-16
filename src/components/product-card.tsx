import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, Pill } from "lucide-react";
import type { Product, SegmentSlug } from "@/lib/catalogue";

/** Stands in for a product photograph until one is supplied. */
export function PackPlaceholder({ segment, className = "" }: { segment: SegmentSlug; className?: string }) {
  const Icon = segment === "ayurvedic" ? Leaf : Pill;
  return (
    <span className={`grid place-items-center bg-mist text-brand-light ${className}`}>
      <Icon aria-hidden strokeWidth={1.1} className="size-1/4 max-h-24 max-w-24" />
    </span>
  );
}

export function ProductCard({ product, segment }: { product: Product; segment: SegmentSlug }) {
  const picture = product.pictures?.[0];
  return (
    <Link
      href={`/products/${segment}/${product.slug}`}
      className="group flex h-full flex-col border border-line bg-white transition-[border-color,box-shadow,translate] duration-300 ease-brand hover:-translate-y-1 hover:border-brand hover:shadow-[0_22px_40px_-28px_rgb(16_26_60/0.5)]"
    >
      <span className="relative block aspect-[4/3] overflow-hidden">
        {picture ? (
          <Image src={picture.image} alt="" fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 100vw" className={`${picture.fit} transition-[scale] duration-700 ease-brand group-hover:scale-[1.04]`} />
        ) : (
          <PackPlaceholder segment={segment} className="absolute inset-0" />
        )}
      </span>
      <span className="flex flex-1 items-end justify-between gap-3 border-t border-line p-5">
        <span>
          {product.form && <span className="block text-[0.9375rem]">{product.form}</span>}
          <span className="mt-0.5 block font-display text-lg leading-snug font-semibold text-ink group-hover:text-brand">
            {product.name}
          </span>
        </span>
        <ArrowRight aria-hidden className="mb-1 size-5 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100" />
      </span>
    </Link>
  );
}
