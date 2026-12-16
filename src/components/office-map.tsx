"use client";

import { useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import type { Office } from "@/lib/company";
import { buttonClass } from "./ui";

/** Google Maps loads only when asked for, so the page stays light and sends nothing to Google by default. */
export function OfficeMap({ office }: { office: Office }) {
  const [open, setOpen] = useState(false);
  const q = encodeURIComponent(office.mapQuery);
  return (
    <div>
      <div className="relative h-72 overflow-hidden border border-line bg-mist-deep lg:h-80">
        {open ? (
          <iframe
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            title={`Map of the ${office.title.toLowerCase()}`}
            className="absolute inset-0 size-full"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="absolute inset-0 grid place-content-center justify-items-center gap-4 p-6 text-center">
            <MapPin aria-hidden strokeWidth={1.4} className="size-9 text-red" />
            <p className="font-display font-semibold text-ink">{office.lines[2]}, Gujarat</p>
            <button type="button" onClick={() => setOpen(true)} className={buttonClass("outline")}>
              Show map
            </button>
          </div>
        )}
      </div>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${q}`}
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-flex min-h-11 items-center gap-2 font-display font-semibold text-brand hover:underline"
      >
        Open in Google Maps
        <ExternalLink aria-hidden className="size-4" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}
