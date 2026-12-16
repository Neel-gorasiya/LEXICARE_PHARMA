"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { inView } from "motion";
import { animate } from "motion/mini";

/** The brand curve from globals.css (--ease-brand), for Motion. */
export const ease = [0.2, 0.7, 0.2, 1] as const;
export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Content blocks that fade up as they scroll in. A match inside another match moves with it, so a card moves as one piece.
const blocks = "main section :is(h2, p, a, dl, ul > li, ol > li, figure, details, form, .photo, .reveal)";
// Left alone: the hero copy and pictures that globals.css animates already, menus and dialogs.
const skip = ".enter, .unveil, nav, dialog, [role=status]";

/**
 * Scroll reveals and the route change fade, for every page, from one place.
 * Only content below the fold is touched, so nothing on screen blinks and pages work as before without JavaScript.
 */
export function ScrollReveal() {
  const path = usePathname();
  const navigated = useRef(false);

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main || reducedMotion()) return;

    if (navigated.current) animate(main, { opacity: [0, 1] }, { duration: 0.45, ease });
    navigated.current = true;

    let stop = () => {};
    // After the router has set the scroll position for the new page.
    const frame = requestAnimationFrame(() => {
      const below = [...main.querySelectorAll<HTMLElement>(blocks)].filter(
        (el) => !el.closest(skip) && !el.parentElement?.closest(blocks) && el.getBoundingClientRect().top > innerHeight,
      );
      // Photographs unveil from the inner edge like the page heroes; everything else fades up.
      const clip = getComputedStyle(main).direction === "rtl" ? "inset(0 10% 0 0)" : "inset(0 0 0 10%)";
      const lift = "translateY(1.5rem)";
      for (const el of below) {
        Object.assign(el.style, el.matches(".photo") ? { clipPath: clip, opacity: "0" } : { transform: lift, opacity: "0" });
        el.dataset.reveal = "";
      }

      // Blocks that come into view together follow one another; a long grid never waits more than half a second.
      let batch: HTMLElement[] = [];
      const play = () => {
        batch.forEach((el, i) => {
          const photo = el.matches(".photo");
          const to = photo ? { clipPath: [clip, "inset(0)"] } : { transform: [lift, "none"] };
          animate(el, { opacity: [0, 1], ...to }, { duration: photo ? 1 : 0.7, delay: Math.min(i, 6) * 0.08, ease }).finished.then(() => {
            for (const p of ["opacity", "transform", "clip-path"]) el.style.removeProperty(p);
            delete el.dataset.reveal;
          });
        });
        batch = [];
      };
      stop = inView(
        below,
        (el) => {
          if (!batch.length) queueMicrotask(play);
          batch.push(el as HTMLElement);
        },
        { margin: "0px 0px -8% 0px" },
      );
    });

    return () => {
      cancelAnimationFrame(frame);
      stop();
    };
  }, [path]);

  return null;
}
