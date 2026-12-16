/** Dotted world map (Natural Earth, public domain) with one marker: Ankleshwar, Gujarat. */
export function WorldMap({ className = "", dots = "bg-brand-light" }: { className?: string; dots?: string }) {
  return (
    <div role="img" aria-label="World map with Ankleshwar, Gujarat, India marked" className={`relative aspect-[3600/1360] ${className}`}>
      <div
        className={`absolute inset-0 ${dots}`}
        style={{ mask: "url(/world-dots.svg) center / 100% 100% no-repeat" }}
      />
      <div aria-hidden className="absolute" style={{ left: "67.22%", top: "42.18%" }}>
        {[7, 14, 22].map((r, i) => (
          <span
            key={r}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-current"
            style={{ width: `min(${r}vw, ${r * 14}px)`, height: `min(${r}vw, ${r * 14}px)`, opacity: 0.6 - i * 0.18 }}
          />
        ))}
        <span className="cross absolute -top-2 -left-2 !size-4" />
      </div>
    </div>
  );
}
