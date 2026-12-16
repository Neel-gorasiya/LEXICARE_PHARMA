"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, LockKeyhole, Mail, Menu, Phone, Search, X } from "lucide-react";
import { company, nav, type NavItem } from "@/lib/company";
import { searchPages, type SearchEntry } from "@/lib/search-index";
import { ButtonLink } from "./ui";
import { LanguageSwitcher } from "./language-switcher";
import { animate } from "motion/mini";
import { ease, reducedMotion } from "./scroll-reveal";

const inSection = (path: string, item: NavItem) =>
  item.href === "/"
    ? path === "/"
    : path.startsWith(item.href) || !!item.children?.some((c) => c.href.split("#")[0] === path);

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`block shrink-0 ${className}`}>
      <Image src="/lexicare-logo.svg" alt="Lexicare Pharma Pvt. Ltd., home" width={585} height={64} preload unoptimized className="h-auto w-full" />
    </Link>
  );
}

function DesktopItem({ item, path }: { item: NavItem; path: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const active = inSection(path, item);
  return (
    <li
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="flex items-center">
        <Link
          href={item.href}
          aria-current={path === item.href ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={`relative flex min-h-11 items-center whitespace-nowrap font-display text-base font-semibold transition-colors hover:text-brand ${active ? "text-brand" : "text-ink"} after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:bg-red after:transition-transform after:duration-300 ${active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"} after:ease-brand`}
        >
          {item.label}
        </Link>
        {item.children && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            aria-label={`${item.label} menu`}
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-6 place-items-center text-ink hover:text-brand focus-visible:-outline-offset-2"
          >
            <ChevronDown aria-hidden className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
      {item.children && (
        <div
          id={id}
          className={`absolute top-full start-0 -ms-5 w-80 pt-4 transition-[opacity,translate,visibility] duration-250 ease-brand ${open ? "visible" : "invisible -translate-y-2 opacity-0"}`}
        >
          <ul className="rounded-ctl border border-line border-t-2 border-t-brand bg-white py-2 shadow-[0_24px_48px_-24px_rgb(16_26_60/0.35)]">
            {item.children.map((c) => (
              <li key={c.href}>
                <Link href={c.href} onClick={() => setOpen(false)} className="group/item block px-5 py-3 hover:bg-mist">
                  <span className="block font-display font-semibold text-ink group-hover/item:text-brand">{c.label}</span>
                  <span className="block text-[0.9375rem] leading-snug">{c.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

function SearchPanel({ onDone, products }: { onDone: () => void; products: SearchEntry[] }) {
  const [query, setQuery] = useState("");
  const results = searchPages(query, products);
  const typed = query.trim().length > 0;
  const shown = typed ? results : searchPages("products").concat(searchPages("manufacturing")).slice(0, 4);
  return (
    <div className="wrap py-8 lg:py-12">
      <div className="flex items-start justify-between gap-4">
        <label htmlFor="site-search" className="t-h3">
          Search the website
        </label>
        <button type="button" onClick={onDone} aria-label="Close search" className="-mt-2 -me-2 grid size-11 place-items-center text-ink hover:text-brand">
          <X aria-hidden className="size-6" />
        </button>
      </div>
      <div className="relative mt-3">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 start-4 size-5 -translate-y-1/2 text-brand" />
        <input
          id="site-search"
          type="search"
          autoFocus
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try softgel, export or Surat"
          className="field min-h-14 ps-12 text-lg"
        />
      </div>
      <p role="status" className="mt-5 text-[0.9375rem]">
        {!typed
          ? "Often visited"
          : results.length
            ? `${results.length} ${results.length === 1 ? "page" : "pages"} found`
            : `No page matches “${query.trim()}”. Try a shorter word, or call ${company.phone.label}.`}
      </p>
      <ul className="mt-2 max-h-[50svh] divide-y divide-line overflow-y-auto">
        {shown.map((r) => (
          <li key={r.href}>
            <Link href={r.href} onClick={onDone} className="group block py-3.5 outline-offset-[-3px]">
              <span className="block font-display font-semibold text-ink group-hover:text-brand">{r.title}</span>
              <span className="block text-[0.9375rem]">{r.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteHeader({ products }: { products: SearchEntry[] }) {
  const path = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLDialogElement>(null);
  const [searching, setSearching] = useState(false);
  const closeDrawer = () => drawer.current?.close();
  const openDrawer = () => {
    const d = drawer.current;
    if (!d) return;
    d.showModal();
    // The menu entries follow the sliding panel in, one after another.
    if (!reducedMotion())
      d.querySelectorAll("nav > ul > li").forEach((li, i) =>
        animate(li, { opacity: [0, 1], transform: ["translateY(0.75rem)", "none"] }, { duration: 0.45, delay: 0.12 + i * 0.045, ease }),
      );
  };

  // The drawer is a phone and tablet control: close it when the window grows past it.
  useEffect(() => {
    const wide = matchMedia("(min-width: 76rem)");
    const close = () => wide.matches && drawer.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const openSearch = () => {
    closeDrawer();
    setSearching(true);
    search.current?.showModal();
  };

  return (
    <>
      <aside aria-label="Contact details" className="on-dark relative z-50 bg-navy text-[0.9375rem] text-white max-[22rem]:text-[0.8125rem]">
        <div className="wrap flex min-h-11 items-center justify-between gap-6">
          <p className="hidden lg:block">Manufacturer and exporter, Ankleshwar, Gujarat, India</p>
          <ul className="flex w-full items-center justify-between gap-x-7 max-[22rem]:gap-x-3 lg:w-auto">
            <li>
              <a href={`mailto:${company.email}`} className="inline-flex min-h-11 items-center gap-2 hover:underline">
                <Mail aria-hidden className="hidden size-4 text-brand-pale sm:block" />
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.phone.href} className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap hover:underline">
                <Phone aria-hidden className="hidden size-4 text-brand-pale sm:block" />
                {company.phone.label}
              </a>
            </li>
            <li className="hidden nav:block">
              <LanguageSwitcher />
            </li>
            <li className="hidden nav:block">
              <a href="/admin/login" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap hover:underline">
                <LockKeyhole aria-hidden className="size-4 text-brand-pale" />
                Admin login
              </a>
            </li>
          </ul>
        </div>
      </aside>

      <header className="header-lift sticky top-0 z-40 border-b border-line bg-white">
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-5 nav:h-[5.25rem] nav:gap-3 min-[83rem]:gap-5">
          <Logo className="w-[10.5rem] min-[350px]:w-[13.5rem] min-[400px]:w-60 nav:w-58 min-[83rem]:w-[17.5rem]" />
          <nav aria-label="Main" className="hidden nav:block">
            <ul className="flex items-center gap-x-3 min-[83rem]:gap-x-5 2xl:gap-x-7">
              {nav.map((item) => (
                <DesktopItem key={item.href} item={item} path={path} />
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1 nav:gap-3">
            <button type="button" onClick={openSearch} aria-label="Search" className="grid size-11 place-items-center rounded-ctl text-ink transition-colors hover:bg-mist hover:text-brand">
              <Search aria-hidden className="size-5" />
            </button>
            <div className="hidden whitespace-nowrap nav:block">
              <ButtonLink href="/contact#inquiry">Send inquiry</ButtonLink>
            </div>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open menu"
              aria-haspopup="dialog"
              className="-me-2.5 grid size-11 place-items-center text-ink nav:hidden"
            >
              <Menu aria-hidden className="size-6" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={search}
        aria-label="Search"
        onClose={() => setSearching(false)}
        onClick={(e) => e.target === e.currentTarget && search.current?.close()}
        className="panel m-0 w-full max-w-none bg-white text-body"
      >
        {searching && <SearchPanel products={products} onDone={() => search.current?.close()} />}
      </dialog>

      <dialog
        ref={drawer}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && closeDrawer()}
        className="drawer m-0 ms-auto h-dvh max-h-none w-full max-w-md bg-white text-body"
      >
        <div className="flex min-h-full flex-col">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line px-5">
            <Image src="/lexicare-logo.svg" alt="Lexicare Pharma Pvt. Ltd." width={585} height={64} unoptimized className="h-auto w-[13.5rem]" />
            <button type="button" onClick={closeDrawer} aria-label="Close menu" className="-me-2.5 grid size-11 place-items-center text-ink">
              <X aria-hidden className="size-6" />
            </button>
          </div>
          <nav aria-label="Menu" className="flex-1 px-5 py-3">
            <ul className="divide-y divide-line">
              {nav.map((item) => (
                <li key={item.href}>
                  {item.children ? (
                    <details className="group" open={inSection(path, item)}>
                      <summary className="flex min-h-14 list-none items-center justify-between font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                        {item.label}
                        <ChevronDown aria-hidden className="size-5 text-brand transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="pb-3">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} onClick={closeDrawer} className="flex min-h-11 items-center border-s-2 border-mist-deep ps-4 hover:border-brand hover:text-brand">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={path === item.href ? "page" : undefined}
                      className="flex min-h-14 items-center font-display text-lg font-semibold text-ink aria-[current=page]:text-brand"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3 border-t border-line bg-mist p-5">
            <ButtonLink href="/contact#inquiry" onClick={closeDrawer} className="w-full">
              Send an inquiry
            </ButtonLink>
            <a href={company.phone.href} className="flex min-h-11 items-center justify-center gap-2 font-display font-semibold text-brand">
              <Phone aria-hidden className="size-4.5" />
              {company.phone.label}
            </a>
            <div className="flex justify-center font-display font-semibold text-ink">
              <LanguageSwitcher up />
            </div>
            <a href="/admin/login" className="flex min-h-11 items-center justify-center gap-2 text-[0.9375rem] text-body hover:text-brand">
              <LockKeyhole aria-hidden className="size-4" />
              Admin login
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
