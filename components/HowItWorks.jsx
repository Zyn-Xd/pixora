"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricing, steps } from "@/lib/content";
import Mesh from "./Mesh";
import { Reveal, SplitHeading, Smiley, ease } from "./ui";

function CursorArrow({ label, color = "#121212" }) {
  return (
    <div className="flex items-start">
      <svg viewBox="0 0 24 24" className="h-5 w-5 drop-shadow-[0_2px_3px_rgba(0,0,0,.35)]">
        <path d="M4 3 L20 11 L12.5 13 L9.5 20 Z" fill={color} stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      {label && (
        <span className="-ml-0.5 mt-3.5 rounded-full px-2 py-0.5 text-[9px] font-medium text-white shadow" style={{ background: color }}>
          {label}
        </span>
      )}
    </div>
  );
}

/* ---------- 01 Subscribe ---------- */
function SubscribeVisual() {
  const [joined, setJoined] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setJoined((v) => !v), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="absolute inset-x-5 top-5">
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [-8, 4, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-3 top-8 z-20"
      >
        <Smiley className="h-11 w-11 drop-shadow-xl" color="#ff6a13" />
      </motion.div>
      <div className="relative ml-5 rounded-2xl bg-[#141414] p-4 text-white shadow-[0_30px_50px_-20px_rgba(0,0,0,.7),inset_0_1px_0_rgba(255,255,255,.08)] transition duration-700 group-hover:-translate-y-2 group-hover:-rotate-2">
        <div className="flex items-center justify-between text-[10px] text-white/55">
          <span>Monthly club</span>
          <span className="flex gap-0.5">
            <i className="h-1 w-1 rounded-full bg-white/40" />
            <i className="h-1 w-1 rounded-full bg-white/40" />
            <i className="h-1 w-1 rounded-full bg-white/40" />
          </span>
        </div>
        <p className="mt-2 text-[26px] font-medium tracking-[-0.03em]">
          ${pricing.monthly.toLocaleString()}
          <span className="ml-1 text-[9px] font-normal tracking-normal text-white/45">/month</span>
        </p>
        <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-0.5 text-[8px] text-white/55">
          {pricing.includes.slice(0, 6).map((i) => (
            <span key={i} className="truncate">• {i}</span>
          ))}
        </div>
        <div className="relative mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
          <motion.span
            animate={{ scale: joined ? [1, 0.85, 1.1, 1] : 1 }}
            transition={{ duration: 0.5 }}
            className={`flex items-center gap-1.5 rounded-lg py-1 pl-1 pr-2.5 text-[9px] transition-colors duration-300 ${joined ? "bg-lime text-ink" : "bg-white/10"}`}
          >
            <span className={`grid h-5 w-5 place-items-center rounded-md ${joined ? "bg-ink/10" : "bg-tang"}`}>
              {joined ? <Check className="h-3 w-3" strokeWidth={3} /> : <Smiley className="h-3.5 w-3.5" color="#ff6a13" flat />}
            </span>
            {joined ? "You're in!" : "Join today"}
          </motion.span>
          <motion.div
            className="absolute z-10"
            animate={{ left: joined ? 66 : 190, top: joined ? 22 : 46, opacity: 1 }}
            transition={{ duration: 0.9, ease }}
          >
            <CursorArrow />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 02 Request ---------- */
const pills = [
  { t: "Presentations", x: 14, y: 14 },
  { t: "Logos", x: 58, y: 9 },
  { t: "Social media", x: 70, y: 22 },
  { t: "Packaging", x: 5, y: 32 },
  { t: "Landing pages", x: 63, y: 39 },
  { t: "Display ads", x: 9, y: 50 },
  { t: "Branding", x: 36, y: 57 },
  { t: "User interface", x: 64, y: 55 },
];

function RequestVisual() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((v) => (v + 3) % pills.length), 1700);
    return () => clearInterval(t);
  }, []);
  const p = pills[active];

  return (
    <div className="absolute inset-0">
      {pills.map((pl, i) => (
        <motion.span
          key={pl.t}
          className={`absolute whitespace-nowrap rounded-full px-2.5 py-1 text-[9px] font-medium shadow-[0_6px_14px_-6px_rgba(0,0,0,.35)] transition-colors duration-300 ${
            i === active ? "bg-ink text-white" : "bg-white/90 text-ink backdrop-blur"
          }`}
          style={{ left: `${pl.x}%`, top: `${pl.y}%` }}
          animate={{ y: [0, i % 2 ? -5 : 5, 0], scale: i === active ? 1.12 : 1 }}
          transition={{ y: { duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }, scale: { type: "spring", stiffness: 300 } }}
        >
          {pl.t}
        </motion.span>
      ))}
      <motion.div
        className="absolute left-1/2 top-[36%] grid h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[20px] bg-gradient-to-b from-[#2a2a2a] to-[#0e0e0e] shadow-[0_24px_40px_-12px_rgba(0,0,0,.7),inset_0_1px_0_rgba(255,255,255,.12)]"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 1.7, repeat: Infinity }}
      >
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-white">
          <path d="M5 9 Q12 20 19 9" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </svg>
      </motion.div>
      <motion.div
        className="absolute z-10"
        animate={{ left: `${p.x + 6}%`, top: `${p.y + 3}%` }}
        transition={{ duration: 0.9, ease }}
      >
        <CursorArrow label="You" color="#ff2e88" />
      </motion.div>
    </div>
  );
}

/* ---------- 03 Receive ---------- */
function MiniDesign({ variant }) {
  if (variant === 0)
    return (
      <div className="h-full w-full bg-gradient-to-b from-[#fde3d3] to-[#f4b99b] p-2.5">
        <p className="font-serif text-[15px] italic leading-[0.9] text-[#4a2618]">Glow,<br />unfiltered</p>
        <div className="mx-auto mt-3 h-12 w-5 rounded-t-full rounded-b-md bg-gradient-to-b from-[#7a3b22] to-[#3b1a0c] shadow-lg" />
      </div>
    );
  if (variant === 1)
    return (
      <div className="h-full w-full bg-[#e9fcd9] p-2.5">
        <div className="flex items-center gap-1">
          <i className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
          <i className="h-1.5 w-8 rounded bg-emerald-900/40" />
        </div>
        <p className="mt-2 text-[11px] font-semibold leading-none tracking-tight text-emerald-950">Grow<br />greener.</p>
        <div className="mt-2 grid grid-cols-2 gap-1">
          <div className="h-8 rounded-md bg-gradient-to-br from-emerald-400 to-emerald-600" />
          <div className="h-8 rounded-md bg-gradient-to-br from-lime-200 to-lime-400" />
        </div>
      </div>
    );
  return (
    <div className="h-full w-full bg-white p-2">
      <Mesh palette="grape" className="h-[74px] rounded-lg" offset={-3} />
      <div className="mt-2 h-1.5 w-12 rounded bg-ink/80" />
      <div className="mt-1 h-1 w-9 rounded bg-ink/25" />
      <div className="mt-2 h-4 w-12 rounded-md bg-ink" />
    </div>
  );
}

function ReceiveVisual() {
  const base = [
    { r: -14, x: -44, y: 14 },
    { r: 11, x: 44, y: 8 },
    { r: -2, x: 0, y: 0 },
  ];
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => v + 1), 3000);
    return () => clearInterval(t);
  }, []);
  const items = ["Logo v2", "Landing page", "Pitch deck", "App icon"];

  return (
    <div className="absolute inset-x-0 top-6 flex justify-center">
      {base.map((b, i) => (
        <motion.div
          key={i}
          className="absolute h-40 w-[108px] overflow-hidden rounded-2xl border-[3px] border-white bg-white shadow-[0_24px_40px_-15px_rgba(0,0,0,.55)]"
          variants={{
            hidden: { rotate: 0, x: 0, y: 30 },
            show: { rotate: b.r, x: b.x, y: b.y, transition: { duration: 1, delay: 0.3 + i * 0.1, ease } },
            hover: { rotate: b.r * 1.5, x: b.x * 1.45, y: b.y - 12, transition: { duration: 0.5, ease } },
          }}
        >
          <MiniDesign variant={i} />
        </motion.div>
      ))}
      <div className="absolute left-1/2 top-[150px] z-10 -translate-x-1/2">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={n}
            initial={{ y: 16, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -10, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease }}
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white py-1.5 pl-1.5 pr-3 text-[10px] font-medium text-ink shadow-[0_12px_24px_-8px_rgba(0,0,0,.4)]"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-lime">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            {items[n % items.length]} delivered
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const visuals = { subscribe: SubscribeVisual, request: RequestVisual, receive: ReceiveVisual };
const pal = { subscribe: "sun", request: "ocean", receive: "ember" };

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <SplitHeading
        className="text-center text-[30px] leading-[1.02] min-[380px]:text-[36px] tracking-[-0.045em] md:text-[54px]"
        segments={["The way design", { text: "should've" }, "\n", "been done in the first place"]}
      />
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => {
          const Visual = visuals[s.key];
          return (
            <Reveal key={s.key} delay={i * 0.12}>
              <motion.article
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover="hover"
                whileTap={{ scale: 0.985 }}
                className="group rounded-[26px] shadow-[0_30px_60px_-30px_rgba(0,0,0,.45)]"
              >
                <Mesh palette={pal[s.key]} offset={i * -5} className="aspect-[1/1.12] rounded-[26px]">
                  <Visual />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/20 to-transparent p-5 pt-10 text-white">
                    <h3 className="text-[21px] font-medium tracking-[-0.02em]">{s.title}</h3>
                    <p className="mt-1 max-w-[260px] text-[12px] leading-snug text-white/85">{s.body}</p>
                  </div>
                </Mesh>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
