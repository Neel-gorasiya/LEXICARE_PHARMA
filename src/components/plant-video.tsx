"use client";

import Image, { type StaticImageData } from "next/image";
import { Play } from "lucide-react";
import { useRef, useState } from "react";

export type Chapter = { time: number; title: string; text: string };

const stamp = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** The plant tour. Nothing downloads until the visitor presses play or a chapter. */
export function PlantVideo({
  src,
  poster,
  posterAlt,
  label,
  chapters,
}: {
  src: string;
  poster: StaticImageData;
  posterAlt: string;
  label: string;
  chapters: Chapter[];
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = (time?: number) => {
    const v = video.current;
    if (!v) return;
    setStarted(true);
    if (time !== undefined) {
      v.currentTime = time;
      v.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    v.play().catch(() => {});
  };

  return (
    <>
      <div className="relative aspect-video overflow-hidden bg-navy">
        <video
          ref={video}
          src={src}
          preload="none"
          playsInline
          controls={started}
          aria-label={label}
          className="size-full"
        />
        {!started && (
          <button type="button" onClick={() => play()} className="group absolute inset-0 cursor-pointer">
            <Image
              src={poster}
              alt={posterAlt}
              fill
              placeholder="blur"
              sizes="(min-width: 1344px) 1248px, 100vw"
              className="object-cover transition-[scale] duration-700 ease-brand group-hover:scale-[1.03]"
            />
            <span aria-hidden className="absolute inset-0 bg-navy/35 transition-colors group-hover:bg-navy/25" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-20 place-items-center rounded-full bg-white text-brand shadow-lg transition-transform duration-300 group-hover:scale-110 sm:size-24">
                <Play aria-hidden className="ms-1 size-8 fill-current sm:size-10" />
                <span className="sr-only">Play: {label}</span>
              </span>
            </span>
          </button>
        )}
      </div>
      <ol className="mt-10 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-5">
        {chapters.map((c, i) => (
          <li key={c.title}>
            <button
              type="button"
              onClick={() => play(c.time)}
              className="group flex h-full w-full cursor-pointer flex-col bg-mist p-6 text-start transition-colors hover:bg-mist-deep"
            >
              <span className="flex items-center justify-between font-display font-semibold text-brand">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className="inline-flex items-center gap-1.5 text-[0.9375rem]">
                  <Play aria-hidden className="size-3.5 fill-current" />
                  {stamp(c.time)}
                  <span className="sr-only">, play from here</span>
                </span>
              </span>
              <span className="t-h3 mt-4 group-hover:text-brand">{c.title}</span>
              <span className="mt-2">{c.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}
