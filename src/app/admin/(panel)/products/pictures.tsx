"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { ArrowUpToLine, CircleAlert, ImagePlus, RefreshCw, Trash2 } from "lucide-react";
import { movePicture, removePicture, updatePicture, uploadPicture } from "./actions";

export type PictureValue = { image: { src: string; width: number; height: number }; alt: string; fit: string };

// Vercel caps a request at 4.5 MB, so larger pictures are scaled down in the browser first (the server re-encodes them anyway).
const sendLimit = 4 * 1024 * 1024;
const pickLimit = 30 * 1024 * 1024;

async function shrink(file: File) {
  if (file.size <= sendLimit) return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
  const canvas = Object.assign(document.createElement("canvas"), { width: Math.round(bitmap.width * scale), height: Math.round(bitmap.height * scale) });
  const g = canvas.getContext("2d")!;
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
  return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
}
const small = "inline-flex min-h-10 items-center gap-1.5 rounded-ctl px-2.5 text-[0.9375rem] font-semibold hover:bg-mist disabled:opacity-50";

export function Pictures({ productId, pictures }: { productId: number; pictures: PictureValue[] }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const send = (file: File | undefined, slot: number | null) => {
    if (!file) return;
    if (file.size > pickLimit) return setError("The picture is larger than 30 MB.");
    setError(null);
    start(async () => {
      const data = new FormData();
      try {
        data.set("file", await shrink(file));
      } catch {
        return setError("This file could not be read as a picture.");
      }
      setError(await uploadPicture(productId, slot, data));
    });
  };
  const act = (fn: () => Promise<unknown>) => start(async () => void (await fn()));

  return (
    <section aria-busy={pending} className="rounded-ctl border border-line bg-white p-5 sm:p-6">
      <h2 className="t-h3">Pictures</h2>
      <p className="mt-1 text-[0.9375rem]">The first picture is the main one. JPG, PNG or WebP, up to 30 MB (large pictures are scaled to 2000 px). Changes go live at once.</p>

      <ul className="mt-5 space-y-4">
        {pictures.map((p, i) => (
          <li key={`${p.image.src}-${i}`} className="rounded-ctl border border-line p-3">
            <div className="relative aspect-[4/3] overflow-hidden border border-line bg-white">
              <Image src={p.image.src} alt={p.alt} fill sizes="22rem" className={p.fit} />
              {i === 0 && <span className="absolute start-2 top-2 rounded-ctl bg-brand px-2 py-0.5 text-[0.8125rem] font-semibold text-white">Main</span>}
            </div>
            <form action={(f) => act(() => updatePicture(productId, i, f))} className="mt-3 space-y-2">
              <label className="block">
                <span className="mb-1 block text-[0.875rem] font-semibold text-ink">Description for screen readers</span>
                <input name="alt" defaultValue={p.alt} className="field !min-h-10 !py-2 text-[0.9375rem]" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[0.875rem] font-semibold text-ink">Framing</span>
                <select name="fit" defaultValue={p.fit} className="field !min-h-10 !py-2 text-[0.9375rem]">
                  {!["object-contain bg-white", "object-cover"].includes(p.fit) && <option value={p.fit}>As set for the old website</option>}
                  <option value="object-contain bg-white">Whole picture on white</option>
                  <option value="object-cover">Fill the frame</option>
                </select>
              </label>
              <button disabled={pending} className={`${small} text-brand`}>Save picture details</button>
            </form>
            <div className="mt-1 flex flex-wrap gap-1 border-t border-line pt-2">
              {i > 0 && (
                <button type="button" disabled={pending} onClick={() => act(() => movePicture(productId, i))} className={`${small} text-ink`}>
                  <ArrowUpToLine aria-hidden className="size-4" />
                  Make main
                </button>
              )}
              <label className={`${small} cursor-pointer text-ink has-disabled:opacity-50`}>
                <RefreshCw aria-hidden className="size-4" />
                Replace
                <input type="file" accept="image/jpeg,image/png,image/webp" disabled={pending} className="sr-only" onChange={(e) => send(e.target.files?.[0], i)} />
              </label>
              <button
                type="button"
                disabled={pending}
                onClick={() => confirm("Take this picture off the product?") && act(() => removePicture(productId, i))}
                className={`${small} text-body hover:text-red`}
              >
                <Trash2 aria-hidden className="size-4" />
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      {!pictures.length && <p className="mt-5 rounded-ctl bg-mist p-4 text-[0.9375rem]">No pictures yet. The website shows a plain panel until one is added.</p>}

      <label className="mt-5 flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-ctl border-2 border-dashed border-brand-pale bg-mist/50 p-4 text-center font-display font-semibold text-brand hover:border-brand has-disabled:opacity-60">
        <ImagePlus aria-hidden className="size-6" />
        {pending ? "Working…" : "Upload a picture"}
        <input type="file" accept="image/jpeg,image/png,image/webp" disabled={pending} className="sr-only" onChange={(e) => (send(e.target.files?.[0], null), (e.target.value = ""))} />
      </label>
      {error && (
        <p role="alert" className="mt-3 flex items-center gap-1.5 text-[0.9375rem] text-red">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </section>
  );
}
