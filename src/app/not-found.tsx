import type { Metadata } from "next";
import { ArrowLink, ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60svh] flex-col items-start justify-center py-20">
      <h1 className="t-h1">This page could not be found</h1>
      <p className="t-lead mt-5 max-w-lg">The address may have changed since the website was redesigned.</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <ArrowLink href="/products">View products</ArrowLink>
      </div>
    </section>
  );
}
