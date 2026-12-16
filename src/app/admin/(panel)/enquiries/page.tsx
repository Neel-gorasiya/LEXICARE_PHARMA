import Link from "next/link";
import { Search } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { row, rows } from "@/lib/db";
import { buttonClass } from "@/components/ui";
import { Badge, PageTitle, Pager, enquiryKinds, enquiryStatuses, formatDate, param } from "../ui";

export const metadata = { title: "Enquiries" };

const perPage = 30;
type Item = { id: number; kind: keyof typeof enquiryKinds; name: string | null; company: string | null; email: string | null; phone: string | null; product: string | null; subject: string | null; status: keyof typeof enquiryStatuses; created_at: string };

export default async function EnquiriesPage({ searchParams }: PageProps<"/admin/enquiries">) {
  await requireAdmin();
  const sp = await searchParams;
  const q = param(sp.q);
  const status = param(sp.status);
  const kind = param(sp.kind);
  const page = Math.max(1, Number(param(sp.page)) || 1);

  const where: string[] = [];
  const args: (string | number)[] = [];
  if (q) {
    where.push("(name ILIKE ? OR company ILIKE ? OR email ILIKE ? OR phone ILIKE ? OR product ILIKE ? OR subject ILIKE ? OR message ILIKE ? OR country ILIKE ?)");
    args.push(...Array(8).fill(`%${q}%`));
  }
  if (status) {
    where.push("status = ?");
    args.push(status);
  }
  if (kind) {
    where.push("kind = ?");
    args.push(kind);
  }
  const filter = where.length ? `WHERE ${where.join(" AND ")}` : "";

  const [{ n }, items] = await Promise.all([
    row<{ n: number }>(`SELECT count(*) AS n FROM enquiries ${filter}`, args),
    rows<Item>(`SELECT id, kind, name, company, email, phone, product, subject, status, created_at FROM enquiries ${filter} ORDER BY id DESC LIMIT ? OFFSET ?`, [
      ...args,
      perPage,
      (page - 1) * perPage,
    ]),
  ]);
  const total = Number(n);

  return (
    <>
      <PageTitle title="Enquiries" lead={`${total} ${total === 1 ? "enquiry" : "enquiries"} match. Newest first.`} />

      <form role="search" className="mb-5 grid gap-3 rounded-ctl border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_12rem_13rem_auto]">
        <label className="relative">
          <span className="sr-only">Search enquiries</span>
          <Search aria-hidden className="pointer-events-none absolute start-3.5 top-1/2 size-4.5 -translate-y-1/2 text-field" />
          <input name="q" defaultValue={q} placeholder="Name, company, email, phone, product…" className="field !ps-10" />
        </label>
        <label>
          <span className="sr-only">Status</span>
          <select name="status" defaultValue={status ?? ""} className="field">
            <option value="">All statuses</option>
            {Object.entries(enquiryStatuses).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Type</span>
          <select name="kind" defaultValue={kind ?? ""} className="field">
            <option value="">All types</option>
            {Object.entries(enquiryKinds).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <button type="submit" className={buttonClass("outline")}>Filter</button>
      </form>

      <div className="relative overflow-x-auto rounded-ctl border border-line bg-white">
        <table className="w-full min-w-[52rem] text-left text-[0.9375rem]">
          <thead className="border-b border-line bg-mist/60 font-display text-ink">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Customer</th>
              <th scope="col" className="px-4 py-3 font-semibold">About</th>
              <th scope="col" className="px-4 py-3 font-semibold">Contact</th>
              <th scope="col" className="px-4 py-3 font-semibold">Received</th>
              <th scope="col" className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((e) => (
              <tr key={e.id} className={`hover:bg-mist/40 ${e.status === "new" ? "bg-[#fffafa]" : ""}`}>
                <td className="px-4 py-3">
                  <Link href={`/admin/enquiries/${e.id}`} className="block font-display font-semibold text-ink hover:text-brand">
                    {e.name || "No name given"}
                  </Link>
                  {e.company && <span className="block text-[0.875rem]">{e.company}</span>}
                </td>
                <td className="max-w-72 px-4 py-3">
                  <span className="block text-[0.875rem] font-semibold text-brand">{enquiryKinds[e.kind]}</span>
                  <span className="block truncate">{e.product || e.subject || "General"}</span>
                </td>
                <td className="px-4 py-3">
                  {e.email && <span className="block">{e.email}</span>}
                  {e.phone && <span className="block whitespace-nowrap">{e.phone}</span>}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{formatDate(e.created_at)}</td>
                <td className="px-4 py-3"><Badge status={e.status} label={enquiryStatuses[e.status]} /></td>
              </tr>
            ))}
            {!items.length && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center">
                  {total || q || status || kind ? "No enquiries match these filters." : "No enquiries yet. Forms sent from the website appear here."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Pager page={page} pages={Math.ceil(total / perPage)} params={{ q, status, kind }} base="/admin/enquiries" />
    </>
  );
}
