import Link from "next/link";
import type { ReactNode } from "react";

export const productStatuses = { published: "Published", draft: "Draft", archived: "Archived" } as const;
export const enquiryStatuses = { new: "New", contacted: "Contacted", in_progress: "In progress", completed: "Completed", closed: "Closed" } as const;
export const enquiryKinds = { general: "Contact inquiry", enquiry: "Product enquiry", callback: "Call back request", quote: "Quote request" } as const;

const tones: Record<string, string> = {
  published: "bg-[#e3f4ea] text-[#17663a]",
  draft: "bg-mist-deep text-brand-dark",
  archived: "bg-[#eceef3] text-body",
  new: "bg-[#fde7e8] text-[#a5000b]",
  contacted: "bg-mist-deep text-brand-dark",
  in_progress: "bg-[#fff1d6] text-[#7a4b00]",
  completed: "bg-[#e3f4ea] text-[#17663a]",
  closed: "bg-[#eceef3] text-body",
};

export function Badge({ status, label }: { status: string; label: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.8125rem] font-semibold whitespace-nowrap ${tones[status] ?? tones.archived}`}>
      {label}
    </span>
  );
}

export function PageTitle({ title, lead, children }: { title: string; lead?: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="t-h2 !text-[2rem]">{title}</h1>
        {lead && <p className="mt-1.5">{lead}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

export function Card({ title, children, className = "", action }: { title?: string; children: ReactNode; className?: string; action?: ReactNode }) {
  return (
    <section className={`rounded-ctl border border-line bg-white p-5 sm:p-6 ${className}`}>
      {title && (
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="t-h3">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/** Previous and next links that keep the current filters. */
export function Pager({ page, pages, params, base }: { page: number; pages: number; params: Record<string, string | undefined>; base: string }) {
  if (pages <= 1) return null;
  const href = (p: number) => `${base}?${new URLSearchParams({ ...Object.fromEntries(Object.entries(params).filter(([, v]) => v)), page: String(p) } as Record<string, string>)}`;
  const link = "inline-flex min-h-11 items-center rounded-ctl border border-line bg-white px-4 font-semibold text-ink hover:border-brand hover:text-brand";
  return (
    <nav aria-label="Pages" className="mt-5 flex items-center justify-between gap-3">
      {page > 1 ? <Link href={href(page - 1)} className={link}>Previous</Link> : <span />}
      <span className="text-[0.9375rem]">Page {page} of {pages}</span>
      {page < pages ? <Link href={href(page + 1)} className={link}>Next</Link> : <span />}
    </nav>
  );
}

export const formatDate = (when: Date | string) =>
  new Date(when).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** First value of a search param, trimmed to a sane length. */
export const param = (v: string | string[] | undefined, max = 100) => (Array.isArray(v) ? v[0] : v)?.trim().slice(0, max) || undefined;
