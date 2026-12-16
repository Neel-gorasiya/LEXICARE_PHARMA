import Link from "next/link";
import { company, offices } from "@/lib/company";
import { Logo } from "./site-header";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Global presence", href: "/global-presence" },
      { label: "Careers", href: "/careers" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "What we do",
    links: [
      { label: "Nutraceutical products", href: "/products/nutraceutical" },
      { label: "Ayurvedic products", href: "/products/ayurvedic" },
      { label: "Manufacturing", href: "/manufacturing" },
      { label: "Third-party manufacturing", href: "/manufacturing#third-party" },
      { label: "Certification", href: "/certification" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer>
      <div className="border-t border-line bg-white">
        <div className="wrap flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
          <Logo className="w-64 lg:w-80" />
          <p className="max-w-md text-[0.9375rem]">
            Manufacturer, third-party manufacturer and exporter. Established {company.established}.
          </p>
        </div>
      </div>
      <div className="on-dark bg-navy text-brand-pale">
        <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 py-14 lg:grid-cols-[1fr_1.35fr_1.35fr_1.75fr_1.25fr] lg:py-16">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-base font-semibold text-white">{col.title}</h2>
              <ul className="mt-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-11 items-center leading-snug hover:text-white hover:underline lg:min-h-9">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          {offices.map((o) => (
            <div key={o.title} className="max-sm:col-span-2">
              <h2 className="text-base font-semibold text-white">{o.title}</h2>
              <address className="mt-4 text-[0.9375rem] leading-relaxed not-italic">
                {o.lines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
            </div>
          ))}
          <div className="max-lg:col-span-2">
            <h2 className="text-base font-semibold text-white">Business inquiries</h2>
            <ul className="mt-3">
              <li>
                <a href={company.phone.href} className="inline-flex min-h-11 items-center font-display text-xl font-semibold text-white hover:underline">
                  {company.phone.label}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="inline-flex min-h-11 items-center hover:text-white hover:underline">
                  {company.email}
                </a>
              </li>
              <li>
                <a href={company.facebook} rel="noreferrer" target="_blank" className="inline-flex min-h-11 items-center hover:text-white hover:underline">
                  Facebook<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className="wrap flex flex-col gap-2 py-6 text-[0.875rem] md:flex-row md:justify-between md:gap-8">
            <p>© {company.name}</p>
            <p>Photographs, except product packs, are licensed stock images from Pexels and are for illustration.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
