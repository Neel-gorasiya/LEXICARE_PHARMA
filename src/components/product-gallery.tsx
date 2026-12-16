"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { animate } from "motion/mini";
import type { Picture } from "@/lib/catalogue";
import { ease, reducedMotion } from "./scroll-reveal";

const zooms = [1, 2, 3, 4];
const tool = "grid size-11 place-items-center rounded-ctl hover:bg-white/10 disabled:opacity-40";

export function ProductGallery({ pictures }: { pictures: Picture[] }) {
  const [shown, setShown] = useState(0);
  const [zoom, setZoom] = useState(1);
  const viewer = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const switched = useRef(false);
  const show = (i: number) => {
    switched.current = true;
    setShown(i);
  };
  // A picture the visitor picked settles in once it has loaded; the first one shows at once.
  const settle = (img: HTMLElement) =>
    switched.current && !reducedMotion() && animate(img, { opacity: [0, 1], transform: ["scale(1.02)", "none"] }, { duration: 0.5, ease });

  // Keep the middle of the picture in view as it grows or shrinks.
  useEffect(() => {
    const s = stage.current;
    if (s) s.scrollTo((s.scrollWidth - s.clientWidth) / 2, (s.scrollHeight - s.clientHeight) / 2);
  }, [zoom, shown]);

  if (!pictures.length) {
    return (
      <div className="grid aspect-[4/3] place-items-center border border-line bg-mist p-6 text-center">
        <p>The old website has no picture of this product.</p>
      </div>
    );
  }

  const main = pictures[shown];
  const go = (step: number) => {
    show((shown + step + pictures.length) % pictures.length);
    setZoom(1);
  };
  const open = () => {
    setZoom(1);
    viewer.current?.showModal();
  };

  return (
    <div>
      <button
        type="button"
        onClick={open}
        aria-label={`Open ${main.alt} full size`}
        className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden border border-line"
      >
        <Image key={shown} src={main.image} alt={main.alt} fill preload={shown === 0} sizes="(min-width: 1024px) 56vw, 100vw" onLoad={(e) => settle(e.currentTarget)} className={main.fit} />
        <span className="absolute end-3 bottom-3 flex items-center gap-1.5 rounded-ctl bg-white/95 px-3 py-1.5 text-[0.9375rem] font-semibold text-ink shadow-sm group-hover:text-brand">
          <ZoomIn aria-hidden className="size-4.5" />
          Click to zoom
        </span>
      </button>
      {pictures.length > 1 && (
        <ul aria-label="Product pictures" className="mt-4 grid grid-cols-5 gap-3 sm:grid-cols-6">
          {pictures.map((p, i) => (
            <li key={p.image.src}>
              <button
                type="button"
                aria-label={`Show picture ${i + 1}: ${p.alt}`}
                aria-pressed={i === shown}
                onClick={() => show(i)}
                className="relative block aspect-square w-full overflow-hidden border border-line aria-pressed:outline-2 aria-pressed:outline-brand"
              >
                <Image src={p.image} alt="" fill sizes="12vw" className={p.fit} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={viewer}
        aria-label="Picture viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" && pictures.length > 1) go(1);
          if (e.key === "ArrowLeft" && pictures.length > 1) go(-1);
        }}
        className="panel on-dark m-0 h-dvh max-h-none w-full max-w-none bg-navy text-white"
      >
        <div className="flex h-full flex-col">
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/15 px-3 py-2 sm:px-5">
            <p className="truncate text-[0.9375rem]">
              {main.alt}
              {pictures.length > 1 && <span className="text-white/70"> ({shown + 1} of {pictures.length})</span>}
            </p>
            <div className="flex shrink-0 items-center gap-1">
              <button type="button" aria-label="Zoom out" disabled={zoom === zooms[0]} onClick={() => setZoom(zooms[zooms.indexOf(zoom) - 1])} className={tool}>
                <ZoomOut aria-hidden className="size-5" />
              </button>
              <span className="w-12 text-center text-[0.9375rem] tabular-nums" aria-live="polite">{zoom * 100}%</span>
              <button type="button" aria-label="Zoom in" disabled={zoom === zooms.at(-1)} onClick={() => setZoom(zooms[zooms.indexOf(zoom) + 1])} className={tool}>
                <ZoomIn aria-hidden className="size-5" />
              </button>
              <button type="button" aria-label="Close" onClick={() => viewer.current?.close()} className={`${tool} ms-2`}>
                <X aria-hidden className="size-6" />
              </button>
            </div>
          </div>
          <div className="relative min-h-0 flex-1">
            <div ref={stage} className="absolute inset-0 overflow-auto">
              <div className="grid min-h-full min-w-full place-items-center p-3 sm:p-6">
                {/* The original file, so small print on the pack stays readable when zoomed. */}
                <Image
                  src={main.image}
                  alt={main.alt}
                  unoptimized
                  onClick={() => setZoom(zoom === 1 ? 2 : 1)}
                  onLoad={(e) => settle(e.currentTarget)}
                  style={zoom > 1 ? { width: `${zoom * 100}%`, maxWidth: "none" } : undefined}
                  className={`h-auto bg-white ${zoom === 1 ? "max-h-[calc(100dvh-7rem)] w-auto max-w-full cursor-zoom-in object-contain" : "cursor-zoom-out"}`}
                />
              </div>
            </div>
            {pictures.length > 1 && (
              <>
                <button type="button" aria-label="Previous picture" onClick={() => go(-1)} className={`${tool} absolute top-1/2 start-2 -translate-y-1/2 bg-navy/80`}>
                  <ChevronLeft aria-hidden className="size-7 rtl:-scale-x-100" />
                </button>
                <button type="button" aria-label="Next picture" onClick={() => go(1)} className={`${tool} absolute top-1/2 end-2 -translate-y-1/2 bg-navy/80`}>
                  <ChevronRight aria-hidden className="size-7 rtl:-scale-x-100" />
                </button>
              </>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
