"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { brand } from "@/lib/content";
import Mesh from "./Mesh";
import { INTRO } from "./Experience";
import { Smiley, Sticker, StartPill, ease, useVisibleInterval } from "./ui";

const WORDS = ["spark", "twist", "glow", "punch"];

function RotatingWord() {
  const [i, setI] = useState(0);
  const ref = useRef(null);
  useVisibleInterval(ref, () => setI((v) => (v + 1) % WORDS.length), 2600);
  return (
    <motion.span ref={ref} layout className="relative inline-flex overflow-hidden pb-[0.14em] pr-[0.08em] align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORDS[i]}
          initial={{ y: "100%", rotate: 8, opacity: 0 }}
          animate={{ y: "0%", rotate: 0, opacity: 1 }}
          exit={{ y: "-100%", rotate: -8, opacity: 0 }}
          transition={{ duration: 0.7, ease }}
          className="inline-block bg-gradient-to-r from-[#ff4fd8] via-[#ff6a13] to-[#ffb300] bg-clip-text font-serif italic tracking-[-0.02em] text-transparent"
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}

const line = {
  hidden: { y: "105%", rotate: 3 },
  show: (d) => ({ y: "0%", rotate: 0, transition: { duration: 1, ease, delay: INTRO + d } }),
};

function HeroCard() {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 15 });
  const gx = useTransform(mx, [-0.5, 0.5], [0, 100]);
  const gy = useTransform(my, [-0.5, 0.5], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,.5) 0%, transparent 45%)`;

  const stickers = [
    { bg: "#ff2e88", c: "#ff2e88", f: "#ffd21f", cls: "left-0 top-2 h-[60px] w-[60px]", r: [-16, -8], d: 0 },
    { bg: "#ff6a13", c: "#ff6a13", f: "#121212", cls: "right-0 top-0 h-[60px] w-[60px]", r: [12, 20], d: 1.2 },
    { bg: "#1a1a1a", c: "#1a1a1a", f: "#ffffff", cls: "bottom-0 left-8 h-[70px] w-[70px]", r: [-6, 4], d: 2.1 },
    { bg: "#ffc800", c: "#ffc800", f: "#121212", cls: "bottom-2 right-2 h-[60px] w-[60px]", r: [8, -2], d: 0.6 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotate: 8, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      transition={{ duration: 1.2, delay: INTRO + 0.15, ease }}
      className="relative mx-auto w-full max-w-[380px] [perspective:1200px] md:ml-auto md:mr-0"
    >
      {/* glow behind card */}
      <div className="absolute -inset-8 -z-10 rounded-[48px] bg-[radial-gradient(closest-side,#ff4fd855,transparent)] blur-2xl" />
      <motion.div
        ref={ref}
        onMouseMove={(e) => {
          const r = ref.current.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="rounded-[30px] shadow-[0_50px_90px_-35px_rgba(120,40,200,.7)]"
      >
        <Mesh palette="hero" className="rounded-[30px] p-5 text-white">
          <motion.div className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light" style={{ background: glare }} />

          <div className="relative flex items-start justify-between">
            <StartPill />
            <div className="relative -mr-1 -mt-1 h-36 w-40">
              {stickers.map((s, i) => (
                <motion.div
                  key={i}
                  className={`absolute ${s.cls}`}
                  initial={{ scale: 0, rotate: -60 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 12, delay: INTRO + 0.6 + i * 0.1 }}
                  whileHover={{ scale: 1.15 }}
                >
                  {/* idle bob + sway runs in CSS, not a JS loop */}
                  <div
                    className="idle-float h-full w-full"
                    style={{ "--bob": `${i % 2 ? 5 : -5}px`, "--dur": `${4 + i}s`, "--dur-r": `${5 + i}s`, "--r0": `${s.r[0]}deg`, "--r1": `${s.r[1]}deg` }}
                  >
                    <Sticker bg={s.bg} color={s.c} face={s.f} className="h-full w-full" blinkDelay={s.d} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative mt-6">
            <h3 className="text-[38px] leading-[0.92] tracking-[-0.045em]">
              Join
              <br />
              {brand.name}
            </h3>
            <p className="mt-2.5 text-[12px] text-white/80">{brand.tagline}</p>

            <a
              href="#pricing"
              className="group relative mt-5 flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-white py-3.5 text-[13px] font-medium text-ink shadow-[0_10px_24px_-10px_rgba(0,0,0,.4)] transition active:scale-[.98]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/[.06] to-transparent transition duration-700 group-hover:translate-x-full" />
              See pricing
              <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </a>

            <a
              href="#book"
              className="group mt-3 flex items-center gap-3 rounded-2xl bg-black/20 p-2.5 ring-1 ring-white/15 backdrop-blur-md transition hover:bg-black/30"
            >
              <Smiley className="h-9 w-9 shrink-0 drop-shadow" color="#ffc800" />
              <div className="flex-1 text-[11px] leading-tight">
                <p className="font-medium">Book a 15-min intro call</p>
                <p className="text-white/65">Schedule now</p>
              </div>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-ink transition duration-300 group-hover:-rotate-45">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </Mesh>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const mx = useMotionValue(50);
  const my = useMotionValue(30);
  const sx = useSpring(mx, { stiffness: 40, damping: 20 });
  const sy = useSpring(my, { stiffness: 40, damping: 20 });
  // Move a pre-painted glow with transforms (compositor only) instead of
  // repainting a full-section gradient on every mousemove.
  const gx = useTransform(sx, (v) => `${v}%`);
  const gy = useTransform(sy, (v) => `${v}%`);

  return (
    <section
      id="top"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="relative"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div className="absolute inset-0" style={{ x: gx, y: gy }}>
          <div className="absolute left-0 top-0 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(255,79,216,.13),transparent)]" />
        </motion.div>
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-28 md:gap-14 md:grid-cols-[1.25fr_1fr] md:pb-28 md:pt-40">
        <div>
          <h1 className="text-[42px] font-normal leading-[0.96] tracking-[-0.05em] min-[380px]:text-[50px] sm:text-[70px] md:text-[86px]">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" variants={line} custom={0} initial="hidden" animate="show">
                A design studio
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span className="block" variants={line} custom={0.1} initial="hidden" animate="show">
                with a <RotatingWord />
              </motion.span>
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: INTRO + 0.45, ease }}
            className="mt-7 text-[16px] leading-relaxed text-ink/45"
          >
            Design subscriptions for everyone.
            <br />
            Pause or cancel anytime.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: INTRO + 0.6, ease }}
            className="mt-9 flex items-center gap-3"
          >
            <div className="flex -space-x-2.5">
              {["#ffc800", "#ff2e88", "#2f3cff", "#22d462"].map((c, i) => (
                <motion.div key={c} whileHover={{ y: -6, zIndex: 10 }} className="relative rounded-full ring-[3px] ring-canvas">
                  <Smiley color={c} face={c === "#2f3cff" ? "#fff" : "#121212"} className="h-8 w-8" blinkDelay={i * 0.7} />
                </motion.div>
              ))}
            </div>
            <div className="text-[12px] leading-tight text-ink/55">
              <p className="text-[#ff9a00]">★★★★★</p>
              Loved by <span className="font-medium text-ink">140+</span> startups & brands
            </div>
          </motion.div>
        </div>
        <HeroCard />
      </div>
    </section>
  );
}
