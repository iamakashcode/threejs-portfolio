"use client";

// Infinite CSS marquee. Content is duplicated so the -50% keyframe loops seamlessly.
export default function Marquee({ items = [], className = "" }) {
  const row = [...items, ...items];
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="mx-8 flex items-center gap-8">
            <span className="font-display text-[7vw] font-semibold uppercase leading-none tracking-tight text-white/10 md:text-[5vw]">
              {item}
            </span>
            <span className="h-2 w-2 rounded-full bg-glow-cyan/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
