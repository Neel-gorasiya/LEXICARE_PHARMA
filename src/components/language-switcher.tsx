"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/*
 * Pages are written in English only. Another language is a machine translation by Google's
 * website translator, run in the visitor's browser: the English content and product data stay
 * untouched, and every page, product pages included, is covered without a copy per language.
 * shortcut: machine translation, not reviewed and not seen by search engines; for audited
 * labels or indexed pages per language, move to translated content files with i18n routing.
 */

const star = (cx: number, cy: number, r: number, turn = 0) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = turn + (i * Math.PI) / 5 - Math.PI / 2;
    const d = i % 2 ? r * 0.382 : r;
    return `${(cx + d * Math.cos(a)).toFixed(2)},${(cy + d * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

const stripes = (colors: string[], vertical = false) =>
  colors.map((c, i) => (vertical ? <rect key={c + i} x={i * 10} width="10" height="20" fill={c} /> : <rect key={c + i} y={(i * 20) / colors.length} width="30" height={20 / colors.length} fill={c} />));

const trigrams = (turn: number) => (
  <g transform={`rotate(${turn} 18 12)`} fill="#000">
    {[-12.2, -10.6, -9, 7.8, 9.4, 11].map((x) => (
      <rect key={x} x={18 + x} y="9" width="1.1" height="6" />
    ))}
  </g>
);

// Simplified flags, drawn to read at 24px.
const flags: Record<string, ReactNode> = {
  en: (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice">
      <clipPath id="flag-gb">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#flag-gb)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  ),
  es: (
    <svg viewBox="0 0 30 20">
      <rect width="30" height="20" fill="#AA151B" />
      <rect y="5" width="30" height="10" fill="#F1BF00" />
    </svg>
  ),
  fr: <svg viewBox="0 0 30 20">{stripes(["#002654", "#fff", "#CE1126"], true)}</svg>,
  de: <svg viewBox="0 0 30 20">{stripes(["#000", "#DD0000", "#FFCE00"])}</svg>,
  it: <svg viewBox="0 0 30 20">{stripes(["#009246", "#fff", "#CE2B37"], true)}</svg>,
  "zh-CN": (
    <svg viewBox="0 0 30 20">
      <rect width="30" height="20" fill="#EE1C25" />
      <g fill="#FFFF00">
        <polygon points={star(5, 5, 3)} />
        {[
          [10, 2],
          [12, 4],
          [12, 7],
          [10, 9],
        ].map(([x, y]) => (
          <polygon key={y} points={star(x, y, 1, Math.atan2(5 - y, 5 - x) + Math.PI / 2)} />
        ))}
      </g>
    </svg>
  ),
  ja: (
    <svg viewBox="0 0 30 20">
      <rect width="30" height="20" fill="#fff" />
      <circle cx="15" cy="10" r="6" fill="#BC002D" />
    </svg>
  ),
  ko: (
    <svg viewBox="0 0 36 24">
      <rect width="36" height="24" fill="#fff" />
      <g transform="rotate(33.69 18 12)">
        <circle cx="18" cy="12" r="6" fill="#CD2E3A" />
        <path d="M12,12 a6,6 0 0 0 12,0 a3,3 0 0 0 -6,0 a3,3 0 0 1 -6,0 z" fill="#0047A0" />
      </g>
      {trigrams(33.69)}
      {trigrams(-33.69)}
    </svg>
  ),
  ar: (
    <svg viewBox="0 0 30 20">
      <rect width="30" height="20" fill="#006C35" />
      <path d="M8,8 q2,-3 4,0 t4,0 t4,0 t3,-1" stroke="#fff" strokeWidth="1.2" fill="none" />
      <path d="M8,13.5 h14" stroke="#fff" strokeWidth="1.2" />
    </svg>
  ),
  pt: (
    <svg viewBox="0 0 30 20">
      <rect width="30" height="20" fill="#DA291C" />
      <rect width="12" height="20" fill="#046A38" />
      <circle cx="12" cy="10" r="4" fill="#FFE900" />
      <path d="M10,7.5 h4 v3.5 a2,2 0 0 1 -4,0 z" fill="#DA291C" />
      <path d="M11,8.5 h2 v2.4 a1,1 0 0 1 -2,0 z" fill="#fff" />
    </svg>
  ),
};

// Codes are the ones Google's translator takes.
const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "zh-CN", name: "Chinese (Simplified)" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "ar", name: "Arabic" },
  { code: "pt", name: "Portuguese" },
];

const Flag = ({ code }: { code: string }) => (
  <span aria-hidden className="block h-4 w-6 shrink-0 overflow-hidden rounded-[2px] shadow-[0_0_0_1px_rgb(16_26_60/0.18)] [&>svg]:size-full">
    {flags[code]}
  </span>
);

// The translator keeps the chosen language in this cookie: "/en/<code>".
const readLanguage = () => {
  const code = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/)?.[1];
  return languages.some((l) => l.code === code) ? code! : "en";
};

function choose(code: string) {
  const gone = "expires=Thu, 01 Jan 1970 00:00:00 GMT";
  // The translator may also have written the cookie for the whole domain: clear every copy.
  for (const domain of ["", `;domain=${location.hostname}`, `;domain=.${location.hostname}`]) {
    document.cookie = `googtrans=;path=/${domain};${gone}`;
  }
  if (code !== "en") document.cookie = `googtrans=/en/${code};path=/;max-age=31536000`;
  location.reload();
}

let started = false;

function startTranslator(code: string) {
  document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
  if (started || code === "en") return;
  started = true;

  // The translator swaps text nodes for its own; React then removes or inserts beside nodes
  // that have moved. Skip those calls instead of crashing the page (facebook/react#11538).
  const { removeChild, insertBefore } = Node.prototype;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T) {
    return child.parentNode === this ? (removeChild.call(this, child) as T) : child;
  };
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null) {
    return ref && ref.parentNode !== this ? node : (insertBefore.call(this, node, ref) as T);
  };

  const host = document.createElement("div");
  host.id = "google_translate_element";
  document.body.append(host);
  const w = window as unknown as { googleTranslateInit: () => void; google: { translate: { TranslateElement: new (o: object, id: string) => unknown } } };
  w.googleTranslateInit = () => new w.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, host.id);
  const script = document.createElement("script");
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateInit";
  script.async = true;
  document.body.append(script);
}

const noChange = () => () => {};

/** The "Select Language" control. `up` opens the list above it, for the foot of the phone menu. */
export function LanguageSwitcher({ up = false }: { up?: boolean }) {
  const current = useSyncExternalStore(noChange, readLanguage, () => "en");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();
  const name = languages.find((l) => l.code === current)!.name;

  useEffect(() => startTranslator(current), [current]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  return (
    <div
      ref={box}
      translate="no"
      className="notranslate relative"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Select language, current: ${name}`}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap hover:underline"
      >
        <Flag code={current} />
        {current === "en" ? "Select Language" : name}
        <ChevronDown aria-hidden className={`size-4 transition-transform duration-200 ${open !== up ? "rotate-180" : ""}`} />
      </button>
      <ul
        id={id}
        className={`absolute z-50 ${up ? "bottom-full left-1/2 -translate-x-1/2" : "end-0 top-full"} w-64 rounded-ctl border border-line border-t-2 border-t-brand bg-white py-2 text-body shadow-[0_24px_48px_-24px_rgb(16_26_60/0.35)] transition-[opacity,translate,visibility] duration-250 ease-brand ${open ? "visible" : "invisible -translate-y-2 opacity-0"}`}
      >
        {languages.map((l) => (
          <li key={l.code}>
            <button
              type="button"
              aria-current={l.code === current ? "true" : undefined}
              onClick={() => (l.code === current ? setOpen(false) : choose(l.code))}
              className="flex min-h-11 w-full items-center gap-3 px-5 text-start text-base hover:bg-mist hover:text-brand aria-[current]:font-semibold aria-[current]:text-brand"
            >
              <Flag code={l.code} />
              {l.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
