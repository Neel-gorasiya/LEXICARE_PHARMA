import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Mail, Phone } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { row, rows } from "@/lib/db";
import { Badge, Card, PageTitle, enquiryKinds, enquiryStatuses, formatDate } from "../../ui";
import { setEnquiryStatus } from "../actions";
import { NoteForm, StatusSelect } from "./forms";

export const metadata = { title: "Enquiry" };

type Enquiry = Record<"name" | "company" | "email" | "phone" | "country" | "product" | "subject" | "message" | "quantity" | "best_time", string | null> & {
  id: number;
  kind: keyof typeof enquiryKinds;
  status: keyof typeof enquiryStatuses;
  created_at: string;
  updated_at: string;
};

export default async function EnquiryPage({ params }: PageProps<"/admin/enquiries/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  const [e, notes, product] = await Promise.all([
    row<Enquiry>("SELECT * FROM enquiries WHERE id = ?", [id]),
    rows<{ id: number; body: string; created_at: string; author: string | null }>(
      "SELECT n.id, n.body, n.created_at, a.name AS author FROM enquiry_notes n LEFT JOIN admins a ON a.id = n.admin_id WHERE n.enquiry_id = ? ORDER BY n.id DESC",
      [id],
    ),
    row<{ id: number }>("SELECT p.id FROM products p JOIN enquiries e ON e.product = p.name WHERE e.id = ? LIMIT 1", [id]),
  ]);
  if (!e) notFound();

  const details: [string, ReactNode][] = [
    ["Name", e.name],
    ["Company", e.company],
    ["Email", e.email && <a href={`mailto:${e.email}`} className="text-brand hover:underline">{e.email}</a>],
    ["Phone", e.phone && <a href={`tel:${e.phone.replace(/[^\d+]/g, "")}`} className="text-brand hover:underline">{e.phone}</a>],
    ["Country", e.country],
    ["Product", e.product && (product ? <Link href={`/admin/products/${product.id}`} className="text-brand hover:underline">{e.product}</Link> : e.product)],
    ["Subject", e.subject && e.subject !== e.product ? e.subject : null],
    ["Quantity", e.quantity],
    ["Best time to call", e.best_time],
  ];

  return (
    <>
      <Link href="/admin/enquiries" className="inline-flex min-h-11 items-center font-semibold text-brand hover:underline">← All enquiries</Link>
      <PageTitle
        title={e.name || "No name given"}
        lead={
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Badge status={e.status} label={enquiryStatuses[e.status]} />
            <span>{enquiryKinds[e.kind]}, received {formatDate(e.created_at)}</span>
          </span>
        }
      >
        {e.email && (
          <a href={`mailto:${e.email}?subject=${encodeURIComponent(`Re: ${e.product || e.subject || "your enquiry"}`)}`} className="inline-flex min-h-11 items-center gap-2 rounded-ctl border border-brand px-4 font-display font-semibold text-brand hover:bg-brand hover:text-white">
            <Mail aria-hidden className="size-4.5" />
            Reply by email
          </a>
        )}
        {e.phone && (
          <a href={`tel:${e.phone.replace(/[^\d+]/g, "")}`} className="inline-flex min-h-11 items-center gap-2 rounded-ctl border border-brand px-4 font-display font-semibold text-brand hover:bg-brand hover:text-white">
            <Phone aria-hidden className="size-4.5" />
            Call
          </a>
        )}
      </PageTitle>

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem] lg:items-start">
        <div className="space-y-6">
          <Card title="Customer and request">
            <dl className="border-t border-line">
              {details.filter(([, v]) => v).map(([term, value]) => (
                <div key={term} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-ink">{term}</dt>
                  <dd className="break-words">{value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-6 font-display font-semibold text-ink">Message</h3>
            <p className="mt-2 rounded-ctl bg-mist p-4 break-words whitespace-pre-line text-ink">{e.message || "No message."}</p>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Status">
            <StatusSelect action={setEnquiryStatus.bind(null, id)} status={e.status} options={enquiryStatuses} />
            <p className="mt-3 text-[0.875rem]">Last changed {formatDate(e.updated_at)}</p>
          </Card>
          <Card title="Internal notes">
            <p className="-mt-2 mb-4 text-[0.9375rem]">Only staff see these.</p>
            <NoteForm id={id} />
            <ol className="mt-5 space-y-3">
              {notes.map((n) => (
                <li key={n.id} className="rounded-ctl border border-line bg-mist/50 p-3">
                  <p className="break-words whitespace-pre-line text-ink">{n.body}</p>
                  <p className="mt-1.5 text-[0.8125rem]">{n.author ?? "Former admin"}, {formatDate(n.created_at)}</p>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </>
  );
}
