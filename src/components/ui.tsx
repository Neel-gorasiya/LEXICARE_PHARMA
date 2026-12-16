import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

const styles = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-brand text-brand hover:bg-brand hover:text-white",
  light: "bg-white text-brand-dark hover:bg-mist-deep",
  ghost: "border border-white/50 text-white hover:border-white hover:bg-white/10",
};

export type ButtonStyle = keyof typeof styles;

export const buttonClass = (style: ButtonStyle = "primary") =>
  `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-ctl px-6 py-3 text-center font-display text-base font-semibold leading-tight transition-[color,background-color,border-color,box-shadow,translate] duration-200 ease-brand hover:-translate-y-px hover:shadow-[0_10px_22px_-14px_rgb(16_26_60/0.55)] active:translate-y-0 active:shadow-none ${styles[style]}`;

export function ButtonLink({
  style,
  className = "",
  ...props
}: ComponentProps<typeof Link> & { style?: ButtonStyle }) {
  return <Link {...props} className={`${buttonClass(style)} ${className}`} />;
}

export function ArrowLink({ className = "text-brand", children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`group/arrow inline-flex min-h-11 items-center gap-2 font-display font-semibold ${className}`}
    >
      <span className="link-line pb-0.5">{children}</span>
      <ArrowRight aria-hidden className="size-4.5 transition-transform duration-300 group-hover/arrow:translate-x-1 rtl:-scale-x-100" />
    </Link>
  );
}

/** A photograph that fills its frame. The frame sets the size and shape. */
export function Photo({
  src,
  alt,
  sizes,
  className = "",
  position,
  priority,
  still,
  caption,
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
  priority?: boolean;
  still?: boolean;
  caption?: string;
}) {
  const Frame = caption ? "figure" : "div";
  return (
    <Frame className={`photo overflow-hidden bg-mist-deep relative ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        className={`object-cover ${priority ? "" : still ? "transition-[scale] duration-700 ease-brand group-hover:scale-[1.03]" : "settle"}`}
        style={{ objectPosition: position }}
      />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy/80 to-transparent px-4 pt-10 pb-3 text-[0.9375rem] font-medium text-white">
          {caption}
        </figcaption>
      )}
    </Frame>
  );
}

export function Breadcrumb({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.9375rem]">
      <ol className="flex flex-wrap items-center gap-x-2.5">
        {[{ label: "Home", href: "/" }, ...trail].map((c, i) => (
          <li key={i} className="flex items-center gap-2.5">
            {i > 0 && <span aria-hidden className="text-field">/</span>}
            {c.href ? (
              <Link href={c.href} className="inline-flex min-h-11 items-center text-brand hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Opening block of every inner page: words on the left, photograph bleeding to the right edge. */
export function PageHero({
  title,
  lead,
  trail,
  image,
  imageAlt,
  position,
  children,
}: {
  title: string;
  lead: string;
  trail: { label: string; href?: string }[];
  image: StaticImageData;
  imageAlt: string;
  position?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-mist">
      <div className="wrap grid lg:min-h-[29rem] lg:grid-cols-12 lg:items-center">
        <div className="pt-6 pb-10 lg:col-span-6 lg:py-14">
          <Breadcrumb trail={trail} />
          <h1 className="t-h1 enter mt-4">{title}</h1>
          <p className="t-lead enter enter-2 mt-5 max-w-[34rem]">{lead}</p>
          {children && <div className="enter enter-3 mt-7 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
      <Photo
        src={image}
        alt={imageAlt}
        priority
        position={position}
        sizes="(min-width: 1024px) 46vw, 100vw"
        className="arc-bl unveil ms-[12%] h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:end-0 lg:ms-0 lg:h-auto lg:w-[45%]"
      />
    </section>
  );
}

/** Closing call to action shared by the inner pages. */
export function InquiryBand({ title, text, label = "Send an inquiry" }: { title: string; text: string; label?: string }) {
  return (
    <section className="on-dark bg-brand">
      <div className="wrap flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-16">
        <div className="max-w-2xl">
          <h2 className="t-h2 text-white">{title}</h2>
          <p className="mt-3 text-white/90">{text}</p>
        </div>
        <ButtonLink href="/contact#inquiry" style="light" className="self-start lg:self-center">
          {label}
        </ButtonLink>
      </div>
    </section>
  );
}
