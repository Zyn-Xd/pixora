"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/lib/content";
import { ease } from "./ui";

export default function Testimonial() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const t = testimonials[i];
  const words = `"${t.quote}"`.split(" ");

  return (
    <section
      className="mx-auto max-w-3xl px-5 py-14 text-center md:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative min-h-[190px] md:min-h-[210px]">
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial="hidden" animate="show" exit="exit">
            <blockquote className="mx-auto max-w-xl font-serif text-[34px] leading-[1.02] tracking-[-0.03em] md:text-[46px]">
              {words.map((w, wi) => (
                <motion.span
                  key={wi}
                  className="inline-block"
                  variants={{
                    hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
                    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { delay: wi * 0.04, duration: 0.6, ease } },
                    exit: { opacity: 0, y: -12, filter: "blur(6px)", transition: { duration: 0.3, delay: wi * 0.015 } },
                  }}
                >
                  {w}&nbsp;
                </motion.span>
              ))}
            </blockquote>
            <motion.figcaption
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: 0.4 } }, exit: { opacity: 0 } }}
              className="mt-6 flex items-center justify-center gap-2.5"
            >
              <span className={`grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br ${t.tone} text-[12px] font-semibold text-white`}>
                {t.name.split(" ").map((n) => n[0]).join("")}
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[12px] font-medium">{t.name}</span>
                <span className="block text-[10px] text-ink/45">{t.role}</span>
              </span>
            </motion.figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center gap-1.5">
        {testimonials.map((_, d) => (
          <button
            key={d}
            aria-label={`Testimonial ${d + 1}`}
            onClick={() => setI(d)}
            className={`h-1.5 rounded-full transition-all duration-500 ${d === i ? "w-6 bg-ink" : "w-1.5 bg-ink/20 hover:bg-ink/40"}`}
          />
        ))}
      </div>
    </section>
  );
}
