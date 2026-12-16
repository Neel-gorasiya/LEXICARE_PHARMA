import Link from "next/link";
import { ArrowRight, ExternalLink, MessageSquareText, Package, Plus, Tags } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { row, rows } from "@/lib/db";
import { ButtonLink } from "@/components/ui";
import { Badge, Card, PageTitle, enquiryKinds, enquiryStatuses, formatDate } from "../ui";

export const metadata = { title: "Dashboard" };

type Recent = { id: number; kind: keyof typeof enquiryKinds; name: string | null; company: string | null; product: string | null; subject: string | null; status: keyof typeof enquiryStatuses; created_at: string };

export default async function Dashboard() {
  const admin = await requireAdmin();
  const [products, categories, enquiries, recent] = await Promise.all([
    rows<{ status: string; n: number }>("SELECT status, count(*) AS n FROM products GROUP BY status"),
    row<{ n: number; used: number }>("SELECT count(*) AS n, (SELECT count(DISTINCT category_id) FROM products WHERE status = 'published') AS used FROM categories"),
    rows<{ status: string; n: number }>("SELECT status, count(*) AS n FROM enquiries GROUP BY status"),
    rows<Recent>("SELECT id, kind, name, company, product, subject, status, created_at FROM enquiries ORDER BY id DESC LIMIT 6"),
  ]);
  const count = (list: { status: string; n: number }[], s?: string) => list.filter((r) => !s || r.status === s).reduce((t, r) => t + Number(r.n), 0);
  const newCount = count(enquiries, "new");

  const stats = [
    { label: "Total products", value: count(products), note: `${count(products, "published")} published, ${count(products, "draft")} draft, ${count(products, "archived")} archived`, icon: Package, href: "/admin/products" },
    { label: "Categories", value: Number(categories.n), note: `${categories.used} with published products`, icon: Tags, href: "/admin/products" },
    { label: "New enquiries", value: newCount, note: `${count(enquiries)} enquiries in total`, icon: MessageSquareText, href: "/admin/enquiries?status=new", alert: newCount > 0 },
  ];

  return (
    <>
      <PageTitle title={`Welcome, ${admin.name.split(" ")[0]}`} lead="Your catalogue and customer enquiries at a glance.">
        <ButtonLink href="/admin/products/new">
          <Plus aria-hidden className="size-5" />
          Add product
        </ButtonLink>
      </PageTitle>

      <ul className="grid gap-5 sm:grid-cols-3">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className="group block h-full rounded-ctl border border-line bg-white p-6 transition-shadow hover:shadow-[0_18px_40px_-28px_rgb(16_26_60/0.5)]">
              <div className="flex items-center justify-between">
                <p className="font-display font-semibold text-ink">{s.label}</p>
                <span className={`grid size-10 place-items-center rounded-full ${s.alert ? "bg-red text-white" : "bg-mist-deep text-brand"}`}>
                  <s.icon aria-hidden className="size-5" />
                </span>
              </div>
              <p className="mt-3 font-display text-[2.75rem] leading-none font-semibold text-ink tabular-nums">{s.value}</p>
              <p className="mt-3 text-[0.9375rem]">{s.note}</p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card
          title="Recent enquiries"
          className="lg:col-span-2"
          action={<Link href="/admin/enquiries" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand hover:underline">All enquiries <ArrowRight aria-hidden className="size-4" /></Link>}
        >
          {recent.length ? (
            <ul className="divide-y divide-line border-t border-line">
              {recent.map((e) => (
                <li key={e.id}>
                  <Link href={`/admin/enquiries/${e.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3.5 hover:text-brand">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display font-semibold text-ink">
                        {e.name || "No name given"}
                        {e.company && <span className="font-sans font-normal text-body">, {e.company}</span>}
                      </span>
                      <span className="block truncate text-[0.9375rem]">
                        {enquiryKinds[e.kind]}
                        {(e.product || e.subject) && `: ${e.product || e.subject}`}
                      </span>
                    </span>
                    <span className="text-[0.875rem] whitespace-nowrap">{formatDate(e.created_at)}</span>
                    <Badge status={e.status} label={enquiryStatuses[e.status]} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="border-t border-line pt-4">No enquiries yet. Enquiries sent from the website appear here.</p>
          )}
        </Card>

        <Card title="Quick actions">
          <ul className="space-y-2">
            {[
              { href: "/admin/products/new", label: "Add a new product", icon: Plus },
              { href: "/admin/enquiries?status=new", label: "Reply to new enquiries", icon: MessageSquareText },
              { href: "/admin/products?status=draft", label: "Review draft products", icon: Package },
              { href: "/admin/products?status=archived", label: "See archived products", icon: Package },
            ].map((a) => (
              <li key={a.label}>
                <Link href={a.href} className="flex min-h-12 items-center gap-3 rounded-ctl border border-line px-4 font-display font-semibold text-ink transition-colors hover:border-brand hover:text-brand">
                  <a.icon aria-hidden className="size-5 text-brand" />
                  {a.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="/" target="_blank" rel="noopener" className="flex min-h-12 items-center gap-3 rounded-ctl border border-line px-4 font-display font-semibold text-ink transition-colors hover:border-brand hover:text-brand">
                <ExternalLink aria-hidden className="size-5 text-brand" />
                Open the public website
              </a>
            </li>
          </ul>
        </Card>
      </div>
    </>
  );
}
