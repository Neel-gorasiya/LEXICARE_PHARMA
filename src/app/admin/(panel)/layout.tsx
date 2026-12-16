import type { Metadata } from "next";
import { LogOut } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { row } from "@/lib/db";
import { AdminNav } from "./admin-nav";
import { logout } from "./actions";

export const metadata: Metadata = { title: { default: "Admin", template: "%s | Lexicare admin" }, robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: LayoutProps<"/admin">) {
  const admin = await requireAdmin();
  const { n } = await row<{ n: number }>("SELECT count(*) AS n FROM enquiries WHERE status = 'new'");
  return (
    <div className="min-h-dvh bg-mist lg:grid lg:grid-cols-[16.5rem_1fr]">
      <aside className="border-b border-line bg-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-e lg:border-b-0">
        <div className="flex items-center justify-between gap-4 px-5 pt-5 pb-3 lg:block lg:px-6 lg:pt-7 lg:pb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/lexicare-logo.svg" alt="Lexicare Pharma Pvt. Ltd." width={585} height={64} className="h-auto w-44 lg:w-full" />
          <p className="flex items-center gap-2 font-display text-[0.875rem] font-semibold text-brand lg:mt-3">
            <span aria-hidden className="cross !size-2.5" />
            Admin portal
          </p>
        </div>
        <AdminNav newEnquiries={Number(n)} />
        <div className="hidden border-t border-line p-5 lg:mt-auto lg:block">
          <p className="truncate font-display font-semibold text-ink">{admin.name}</p>
          <p className="truncate text-[0.9375rem]">{admin.email}</p>
          <form action={logout} className="mt-3">
            <button type="submit" className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:underline">
              <LogOut aria-hidden className="size-4.5" />
              Sign out
            </button>
          </form>
        </div>
        <form action={logout} className="flex items-center justify-between gap-3 border-t border-line px-5 py-2 lg:hidden">
          <span className="truncate text-[0.9375rem]">{admin.email}</span>
          <button type="submit" className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
            <LogOut aria-hidden className="size-4.5" />
            Sign out
          </button>
        </form>
      </aside>
      <div className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-[78rem]">{children}</div>
      </div>
    </div>
  );
}
