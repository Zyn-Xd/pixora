"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus, Send } from "lucide-react";
import { brand, faqs } from "@/lib/content";
import Mesh from "./Mesh";
import { Reveal, Smiley, SplitHeading, ease } from "./ui";

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${brand.email}`;
    }
  };

  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr] md:py-20">
      <div>
        <SplitHeading
          className="text-[42px] leading-[0.95] tracking-[-0.045em] md:text-[56px]"
          segments={[{ text: "Frequently" }, "asked", "\n", "questions"]}
        />
        <ul className="mt-8 max-w-xl divide-y divide-ink/[.07]">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={f.q} delay={Math.min(i * 0.03, 0.3)} y={12}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-4 py-3.5 text-left text-[13px]"
                >
                  <span className={`transition ${isOpen ? "font-medium" : "text-ink/80 group-hover:text-ink"}`}>{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0, backgroundColor: isOpen ? "#121212" : "rgba(0,0,0,0)" }}
                    transition={{ duration: 0.35, ease }}
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${isOpen ? "text-white" : "text-ink/60"}`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 pr-10 text-[12px] leading-relaxed text-ink/55">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>
      </div>

      <div className="md:pt-2">
        <Reveal className="md:sticky md:top-24">
          <motion.div
            whileHover={{ rotate: -1.5, y: -4 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="rounded-[26px] shadow-[0_30px_60px_-30px_rgba(255,74,28,.7)]"
          >
            <Mesh palette="ember" className="rounded-[26px] p-5 text-white">
            <motion.div animate={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }} className="w-fit">
              <Smiley className="h-20 w-20 drop-shadow-[0_14px_18px_rgba(0,0,0,.3)]" color="#ffc800" />
            </motion.div>
            <h3 className="mt-14 text-[30px] leading-[0.95] tracking-[-0.04em]">
              Book a 15-min
              <br />
              intro call
            </h3>
            <a
              href="#book"
              className="group mt-5 flex items-center justify-center gap-2 rounded-xl bg-white py-3 text-[13px] font-medium text-ink transition hover:shadow-xl active:scale-[.98]"
            >
              Book a call
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </a>
            <button onClick={copy} className="group mt-4 flex w-full items-center gap-3 rounded-xl p-1 text-left">
              <Send className="h-5 w-5 -rotate-12 text-white/90 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              <span className="flex-1 text-[11px] leading-tight">
                <span className="block">Prefer to email?</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={copied ? "c" : "e"}
                    initial={{ y: 6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -6, opacity: 0 }}
                    className="block text-white/65"
                  >
                    {copied ? "Copied to clipboard ✓" : brand.email}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-ink transition group-hover:-rotate-45">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
            </Mesh>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
