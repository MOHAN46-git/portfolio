import { marqueeItems } from "@/content/marquee";

export function TechMarquee() {
  if (marqueeItems.length === 0) return null;

  const track = [...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-label="Technologies"
      className="w-full overflow-hidden border-y border-line bg-surface py-4"
    >
      <div className="flex w-max animate-marquee items-center whitespace-nowrap">
        {track.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-6 px-3 font-body text-xs font-medium uppercase tracking-widest text-muted tabular-nums"
          >
            <span>{item}</span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
