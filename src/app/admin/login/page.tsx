import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin/dashboard");
  return (
    <div className="grid min-h-dvh place-items-center bg-mist px-5 py-12">
      <div className="w-full max-w-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/lexicare-logo.svg" alt="Lexicare Pharma Pvt. Ltd." width={585} height={64} className="mx-auto h-auto w-64" />
        <div className="mt-8 rounded-ctl border-t-4 border-brand bg-white p-7 shadow-[0_24px_60px_-36px_rgb(16_26_60/0.45)] sm:p-9">
          <p className="flex items-center gap-2.5 font-display text-[0.9375rem] font-semibold text-brand">
            <span aria-hidden className="cross" />
            Admin portal
          </p>
          <h1 className="t-h2 mt-2 !text-3xl">Sign in</h1>
          <p className="mt-2">For Lexicare staff only.</p>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
