"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { brand, timeSlots } from "@/lib/content";
import { Logo, Reveal, Smiley, SplitHeading, ease, useFinePointer } from "./ui";

const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const strip = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

function Calendar() {
  const today = useMemo(() => strip(new Date()), []);
  const limit = useMemo(() => new Date(today.getFullYear(), today.getMonth() + 3, 0), [today]);
  // Late in the month? Open on next month so there are plenty of free days.
  const [view, setView] = useState(
    new Date(today.getFullYear(), today.getMonth() + (today.getDate() > 22 ? 1 : 0), 1)
  );
  const [dir, setDir] = useState(1);
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const [booked, setBooked] = useState(false);

  const cells = useMemo(() => {
    const first = view.getDay();
    const total = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const out = Array.from({ length: first }, () => null);
    for (let d = 1; d <= total; d++) out.push(new Date(view.getFullYear(), view.getMonth(), d));
    while (out.length % 7) out.push(null);
    return out;
  }, [view]);

  const available = (d) => d && d > today && d <= limit && d.getDay() !== 0 && d.getDay() !== 6;
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
  const canNext = new Date(view.getFullYear(), view.getMonth() + 1, 1) <= limit;
  const shift = (n) => {
    setDir(n);
    setView(new Date(view.getFullYear(), view.getMonth() + n, 1));
  };

  const reset = () => {
    setBooked(false);
    setDay(null);
    setSlot(null);
  };

  return (
    <div id="book" className="scroll-mt-24 rounded-[22px] bg-[#1a1a1c] p-5 text-white ring-1 ring-white/5">
      <AnimatePresence mode="wait">
        {booked ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[300px] flex-col items-center justify-center text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="grid h-14 w-14 place-items-center rounded-full bg-lime text-ink"
            >
              <Check className="h-7 w-7" strokeWidth={3} />
            </motion.div>
            <p className="mt-5 text-[18px] font-medium">You&apos;re booked!</p>
            <p className="mt-1 text-[12px] text-white/50">
              {day.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at {slot}
            </p>
            <button onClick={reset} className="mt-6 text-[11px] text-white/60 underline underline-offset-4 hover:text-white">
              Book another time
            </button>
          </motion.div>
        ) : (
          <motion.div key="cal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium">
                {view.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </p>
              <div className="flex gap-1">
                <button disabled={!canPrev} onClick={() => shift(-1)} aria-label="Previous month" className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-white/10 disabled:opacity-25">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button disabled={!canNext} onClick={() => shift(1)} aria-label="Next month" className="grid h-7 w-7 place-items-center rounded-full transition hover:bg-white/10 disabled:opacity-25">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-7 gap-1.5 text-center font-mono text-[8px] uppercase tracking-widest text-white/40">
              {WEEK.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>
            <div className="relative mt-2 overflow-hidden">
              <AnimatePresence mode="popLayout" custom={dir} initial={false}>
                <motion.div
                  key={view.toISOString()}
                  custom={dir}
                  initial={{ x: dir * 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: dir * -40, opacity: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="grid grid-cols-7 gap-1.5"
                >
                  {cells.map((d, i) => {
                    if (!d) return <span key={i} className="aspect-square" />;
                    const ok = available(d);
                    const sel = day && d.getTime() === day.getTime();
                    return (
                      <motion.button
                        key={i}
                        whileTap={ok ? { scale: 0.85 } : undefined}
                        disabled={!ok}
                        onClick={() => {
                          setDay(d);
                          setSlot(null);
                        }}
                        className={`aspect-square rounded-lg text-[11px] transition ${
                          sel
                            ? "bg-white font-semibold text-ink"
                            : ok
                              ? "bg-white/[.09] text-white hover:bg-white/20"
                              : "bg-white/[.03] text-white/20"
                        }`}
                      >
                        {d.getDate()}
                      </motion.button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {day && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="overflow-hidden"
                >
                  <p className="mt-5 text-[11px] text-white/50">
                    {day.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })} · 15 min · Central Time
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {timeSlots.map((t, i) => (
                      <motion.button
                        key={t}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => setSlot(t)}
                        className={`rounded-lg py-2 text-[11px] ring-1 transition ${
                          slot === t ? "bg-white text-ink ring-white" : "ring-white/15 hover:ring-white/50"
                        }`}
                      >
                        {t}
                      </motion.button>
                    ))}
                  </div>
                  <button
                    disabled={!slot}
                    onClick={() => setBooked(true)}
                    className="mt-3 w-full rounded-xl bg-sun py-2.5 text-[12px] font-medium text-ink transition enabled:hover:brightness-105 enabled:active:scale-[.98] disabled:opacity-30"
                  >
                    {slot ? `Confirm ${slot}` : "Pick a time"}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const pile = [
  { c: "#27e36b", f: "#121212", x: 0, y: 34, s: 120, r: -10 },
  { c: "#ff2e88", f: "#ffd21f", x: 80, y: 8, s: 118, r: 8 },
  { c: "#ffd21f", f: "#121212", x: 165, y: 0, s: 112, r: -6 },
  { c: "#2f3cff", f: "#ffffff", x: 250, y: 6, s: 116, r: 12 },
  { c: "#ffb800", f: "#121212", x: 120, y: 74, s: 100, r: 4 },
  { c: "#121212", f: "#ffffff", x: 70, y: 96, s: 92, r: -14 },
  { c: "#ff6a13", f: "#121212", x: 205, y: 80, s: 108, r: 10 },
  { c: "#ff2e88", f: "#ffffff", x: 300, y: 70, s: 112, r: -4 },
  { c: "#e0115f", f: "#ffd21f", x: 380, y: 60, s: 96, r: 14 },
];

function SmileyPile() {
  const box = useRef(null);
  const fine = useFinePointer();
  return (
    <div ref={box} className="relative h-[230px] w-full max-w-[490px] origin-bottom-left scale-[.62] min-[380px]:scale-[.72] sm:scale-100">
      {pile.map((p, i) => (
        <motion.div
          key={i}
          drag={fine}
          dragConstraints={box}
          dragElastic={0.3}
          dragSnapToOrigin
          className="absolute cursor-grab active:cursor-grabbing"
          style={{ left: p.x, top: p.y, width: p.s, zIndex: i }}
          initial={{ y: 260, rotate: p.r * 3 }}
          whileInView={{ y: 0, rotate: p.r }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.08, rotate: p.r - 12, zIndex: 20 }}
          whileDrag={{ scale: 1.15, zIndex: 30 }}
          transition={{ type: "spring", stiffness: 110, damping: 11, delay: 0.1 + i * 0.07 }}
        >
          <Smiley color={p.c} face={p.f} className="pointer-events-none w-full drop-shadow-[0_10px_20px_rgba(0,0,0,.5)]" blinkDelay={i * 0.45} />
        </motion.div>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-night text-white">
      <div aria-hidden className="absolute -right-[260px] -top-[60px] -z-10 h-[660px] w-[660px] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,.25),rgba(124,58,237,.1)_60%,transparent)]" style={{ animation: "drift-a 20s ease-in-out infinite" }} />
      <div aria-hidden className="absolute -bottom-[120px] -left-[140px] -z-10 h-[600px] w-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(255,46,136,.2),rgba(255,46,136,.08)_60%,transparent)]" style={{ animation: "drift-c 24s ease-in-out infinite" }} />
      <div className="mx-auto max-w-6xl px-5 pt-14 md:pt-20">
        <Logo dark />
        <div className="mt-10 grid items-start gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <SplitHeading
              className="text-[34px] leading-[0.98] tracking-[-0.045em] min-[380px]:text-[40px] md:text-[56px]"
              segments={[`See if ${brand.name} is`, "\n", "the right fit for you", "\n", { text: "(it totally is)" }]}
            />
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-white/50">
                Schedule a quick, 15 minute guided tour through {brand.name}. Pick any weekday that works for you.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Calendar />
          </Reveal>
        </div>

        <div className="mt-10 md:-mt-6">
          <SmileyPile />
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[11px] text-white/45 sm:flex-row sm:items-center sm:gap-8">
          <span className="text-white/80">Headquartered in {brand.hq}</span>
          <a href="#terms" className="transition hover:text-white">Terms of service</a>
          <a href="#privacy" className="transition hover:text-white">Privacy Policy</a>
          <span className="sm:ml-auto">
            © {new Date().getFullYear()} {brand.name} Studio
          </span>
        </div>
      </div>
    </footer>
  );
}
