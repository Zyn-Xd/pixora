"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Mesh from "./Mesh";
import Icon3D from "./Icons3D";
import { benefits, brand } from "@/lib/content";
import { Eyebrow, Reveal, SplitHeading, ease } from "./ui";


export function About() {
  return (
    <Reveal className="mx-auto max-w-xl px-5 py-10">
      <div className="rounded-2xl border border-dashed border-ink/15 bg-white/25 px-6 py-8 text-center text-[13px] leading-relaxed text-ink/50 md:px-12">
        First launched in {brand.founded}, {brand.name}{" "}
        <span className="font-serif text-[15px] italic text-ink">reimagined</span> the design industry with its
        subscription-based model. To this day, {brand.name} is run entirely by{" "}
        <a href="#book" className="text-ink underline decoration-ink/30 underline-offset-2 transition hover:decoration-ink">
          {brand.founder}
        </a>
        . {brand.name} doesn&apos;t hire extra designers or outsource work — instead, it focuses on delivering top-notch
        quality to a limited roster of clients at a time.
      </div>
    </Reveal>
  );
}

export default function Benefits() {
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    // Only re-render when an edge actually flips, not on every scroll event.
    setEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const go = (dir) => {
    const el = track.current;
    const card = el.querySelector("[data-card]");
    el.scrollBy({ left: dir * (card.offsetWidth + 14) * 2, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <div className="text-center">
        <Eyebrow>Membership benefits</Eyebrow>
        <SplitHeading
          className="mt-5 text-[32px] leading-[1] tracking-[-0.045em] min-[380px]:text-[38px] sm:text-[44px] md:text-[60px]"
          segments={['It\'s "you\'ll never go', "\n", 'back"', { text: "better" }]}
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-5 max-w-sm text-[13px] leading-relaxed text-ink/45">
            {brand.name} replaces unreliable freelancers and expensive agencies for one flat monthly fee, with designs
            delivered so fast you won&apos;t want to go anywhere else.
          </p>
        </Reveal>
      </div>

      <div
        ref={track}
        onScroll={update}
        className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-px-5 px-5 pb-2"
      >
        {benefits.map((b, i) => {
          return (
            <motion.div
              key={b.title}
              data-card
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08, ease }}
              className="group w-[44%] shrink-0 snap-start sm:w-[30%] md:w-[calc((100%-56px)/5)]"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="rounded-[22px] shadow-[0_24px_40px_-24px_rgba(0,0,0,.45)]"
              >
                <Mesh palette={b.pal} offset={i * -3} className="grid aspect-square place-items-center rounded-[22px]">
                  <div
                    className="idle-float h-[58%] w-[58%] transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:perspective(400px)_rotateY(18deg)_rotateX(8deg)_scale(1.08)]"
                    style={{ "--bob": "-6px", "--dur": `${4 + (i % 3)}s`, "--dur-r": `${(4 + (i % 3)) / 2}s`, "--r1": `${i % 2 ? 4 : -4}deg` }}
                  >
                    <Icon3D name={b.icon} tint={b.tint} className="h-full w-full" />
                  </div>
                </Mesh>
              </motion.div>
              <h3 className="mt-3.5 text-[14px] font-medium tracking-[-0.01em]">{b.title}</h3>
              <p className="mt-1 pr-2 text-[11px] leading-snug text-ink/45">{b.body}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 flex gap-2">
        {[
          { d: -1, I: ChevronLeft, off: edge.start, label: "Previous" },
          { d: 1, I: ChevronRight, off: edge.end, label: "Next" },
        ].map(({ d, I, off, label }) => (
          <button
            key={label}
            aria-label={label}
            onClick={() => go(d)}
            disabled={off}
            className="grid h-9 w-9 place-items-center rounded-full bg-white shadow-sm ring-1 ring-black/5 transition hover:scale-110 active:scale-95 disabled:scale-100 disabled:opacity-40"
          >
            <I className="h-4 w-4" />
          </button>
        ))}
      </div>
    </section>
  );
}
