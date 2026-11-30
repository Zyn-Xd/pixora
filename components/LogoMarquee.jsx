"use client";

import { clients } from "@/lib/content";

export default function LogoMarquee({ reverse = false }) {
  const row = [...clients, ...clients];
  return (
    <div className="mx-auto max-w-4xl overflow-hidden py-6 mask-fade-x">
      <div
        className="flex w-max animate-marquee items-center gap-14 hover:[animation-play-state:paused]"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {row.map((c, i) => (
          <span
            key={i}
            className={`flex shrink-0 items-center gap-1.5 text-[18px] text-ink/80 grayscale transition hover:text-ink ${c.style}`}
            aria-hidden={i >= clients.length}
          >
            <span className="text-[14px]">{c.glyph}</span>
            {c.name}
          </span>
        ))}
      </div>
    </div>
  );
}
