"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, LayoutDashboard, MessageSquareText, Package } from "lucide-react";

const items = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquareText },
];

export function AdminNav({ newEnquiries }: { newEnquiries: number }) {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="relative overflow-x-auto px-3 pb-3 lg:px-4">
      <ul className="flex gap-1 lg:flex-col">
        {items.map(({ href, label, icon: Icon }) => {
          const active = path.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-ctl px-3 font-display font-semibold whitespace-nowrap transition-colors ${active ? "bg-brand text-white" : "text-ink hover:bg-mist hover:text-brand"}`}
              >
                <Icon aria-hidden className="size-5" />
                {label}
                {href === "/admin/enquiries" && newEnquiries > 0 && (
                  <span className={`ms-auto rounded-full px-2 text-[0.8125rem] ${active ? "bg-white text-brand" : "bg-red text-white"}`}>
                    {newEnquiries}
                    <span className="sr-only"> new</span>
                  </span>
                )}
              </Link>
            </li>
          );
        })}
        <li className="lg:mt-3 lg:border-t lg:border-line lg:pt-3">
          <a href="/" target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3 rounded-ctl px-3 font-display font-semibold whitespace-nowrap text-ink hover:bg-mist hover:text-brand">
            <ExternalLink aria-hidden className="size-5" />
            View website
          </a>
        </li>
      </ul>
    </nav>
  );
}
