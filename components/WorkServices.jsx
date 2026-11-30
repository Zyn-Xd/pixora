"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { services, work } from "@/lib/content";
import Mesh from "./Mesh";
import { Reveal, Smiley, ease, useFinePointer } from "./ui";

/** Code-drawn "project" artwork so the site ships without image assets. */
export function WorkArt({ variant, className = "" }) {
  const base = `relative overflow-hidden ${className}`;
  switch (variant) {
    case "finance":
      return (
        <div className={`${base} bg-gradient-to-b from-[#17171c] to-[#0a0a0d] p-2.5 text-white sm:p-4`}>
          <div className="flex items-center justify-between text-[9px] text-white/45">
            <span className="flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-lime" />Ledgerly</span>
            <span>Aug</span>
          </div>
          <p className="mt-2 text-[9px] text-white/45 sm:mt-3">Total balance</p>
          <p className="text-[17px] font-medium tracking-[-0.03em] sm:text-[24px]">$48,210<span className="text-white/40">.52</span></p>
          <Mesh palette="lime" offset={-6} className="mt-3 h-[30%] rounded-xl p-2.5">
            <div className="flex h-full flex-col justify-between">
              <i className="h-2.5 w-4 rounded-sm bg-white/70" />
              <p className="font-mono text-[8px] tracking-widest text-black/60">•••• 4021</p>
            </div>
          </Mesh>
          <svg viewBox="0 0 100 34" className="mt-3 w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lg-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#a3e635" stopOpacity=".45" />
                <stop offset="1" stopColor="#a3e635" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 28 L14 22 L28 25 L42 13 L57 17 L72 7 L86 11 L100 3 V34 H0 Z" fill="url(#lg-fill)" />
            <path d="M0 28 L14 22 L28 25 L42 13 L57 17 L72 7 L86 11 L100 3" stroke="#a3e635" strokeWidth="1.6" fill="none" />
          </svg>
        </div>
      );
    case "beauty":
      return (
        <div className={`${base} bg-gradient-to-b from-[#fbe7da] via-[#f5cdb6] to-[#e7a988] p-4`}>
          <p className="font-mono text-[8px] tracking-[0.25em] text-[#4a2618]/60">GLOW THEORY</p>
          <p className="mt-2 font-serif text-[30px] italic leading-[0.88] text-[#3b1a0c]">Glow,<br />unfiltered.</p>
          <div className="absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffc6a5,#e0703f_60%,#a8431c)] opacity-90" />
          <div className="absolute bottom-5 left-5 flex items-end gap-2">
            <div className="relative h-20 w-9 rounded-t-[14px] rounded-b-lg bg-gradient-to-r from-[#5c2a14] via-[#8a4826] to-[#4a2010] shadow-[0_10px_20px_-6px_rgba(60,20,5,.6)]">
              <div className="absolute -top-3 left-1/2 h-4 w-4 -translate-x-1/2 rounded-sm bg-[#2a1208]" />
              <div className="absolute inset-x-1.5 top-8 h-5 rounded-sm bg-[#f8e1cf]/90" />
              <div className="absolute left-1.5 top-2 h-12 w-1 rounded-full bg-white/30" />
            </div>
            <div className="relative h-14 w-11 rounded-xl bg-gradient-to-r from-[#fff7f1] via-white to-[#efd9c9] shadow-[0_10px_20px_-6px_rgba(60,20,5,.4)]">
              <div className="absolute -top-2 inset-x-1 h-3 rounded-md bg-[#c9a17f]" />
            </div>
          </div>
        </div>
      );
    case "device":
      return (
        <div className={`${base} grid place-items-center bg-gradient-to-b from-[#dfe1e5] to-[#b9bdc4]`}>
          <div className="absolute h-[70%] w-[70%] rounded-full bg-[#ff6a13]/30 blur-2xl" />
          <div className="relative h-[72%] w-[46%] rotate-[-8deg] rounded-[22px] bg-gradient-to-br from-[#2b2b2e] via-[#141416] to-[#050506] p-[6%] shadow-[0_30px_40px_-15px_rgba(0,0,0,.6),inset_0_1px_0_rgba(255,255,255,.15)]">
            <div className="flex h-full flex-col items-center justify-between rounded-[16px] border border-white/10 py-3">
              <span className="font-mono text-[7px] tracking-[0.3em] text-white/40">OCTAVE</span>
              <div className="relative h-14 w-14 rounded-full bg-[radial-gradient(circle_at_40%_35%,#3a3a3e,#0b0b0c)] shadow-[inset_0_2px_6px_rgba(0,0,0,.8),0_1px_0_rgba(255,255,255,.08)]">
                <div className="absolute inset-3 rounded-full bg-[repeating-radial-gradient(circle,#1d1d20_0_1px,#0b0b0c_1px_3px)]" />
              </div>
              <i className="h-1.5 w-1.5 rounded-full bg-tang shadow-[0_0_8px_#ff6a13]" />
            </div>
          </div>
        </div>
      );
    case "poster":
      return (
        <Mesh palette="sun" offset={-2} className={`${base} p-4`}>
          <p className="text-[42px] font-semibold leading-[0.82] tracking-[-0.07em] text-ink">HELLO<br />SUMMER</p>
          <div className="absolute -bottom-8 right-2 w-28"><Smiley color="#ff2e88" face="#ffd21f" className="w-full" /></div>
          <div className="absolute bottom-3 left-4 font-mono text-[9px] text-ink/70">JUN — AUG</div>
        </Mesh>
      );
    case "app":
      return (
        <Mesh palette="ocean" offset={-4} className={`${base} p-4`}>
          <div className="rounded-xl bg-white p-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                <i className="h-1.5 w-1.5 rounded-full bg-rose" />
                <i className="h-1.5 w-1.5 rounded-full bg-sun" />
                <i className="h-1.5 w-1.5 rounded-full bg-lime" />
              </div>
              <span className="text-[8px] font-semibold text-volt">Taskbird</span>
            </div>
            {[80, 60, 90, 45, 70].map((w, i) => (
              <div key={i} className="mt-2 flex items-center gap-2">
                <i className={`h-3 w-3 rounded ${i === 1 ? "bg-volt" : "bg-volt/15"}`} />
                <i className="h-1.5 rounded bg-ink/15" style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
        </Mesh>
      );
    default:
      return (
        <div className={`${base} grid place-items-center bg-[#ffe1ef]`}>
          <div className="grid h-24 w-24 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff7ab6,#ff2e88_55%,#c2005e)] shadow-[0_20px_30px_-10px_rgba(194,0,94,.5)]">
            <div className="h-9 w-9 rotate-45 rounded-lg bg-[#ffe1ef]" />
          </div>
          <p className="absolute bottom-4 text-[14px] font-semibold tracking-[-0.03em] text-rose">bloom & co</p>
        </div>
      );
  }
}

function WorkModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center bg-black/50 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Recent work"
        >
          <motion.div
            initial={{ y: 60, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 40, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-5 md:p-7"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] tracking-tight">
                Recent <span className="font-serif italic">work</span>
              </h3>
              <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-ink/5 transition hover:rotate-90 hover:bg-ink/10">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
              {work.map((w, i) => (
                <motion.div
                  key={w.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, ease, duration: 0.5 }}
                  className="group cursor-pointer"
                >
                  <WorkArt variant={w.variant} className="aspect-[4/5] rounded-2xl transition duration-500 group-hover:scale-[1.03]" />
                  <div className="mt-2 flex items-center justify-between">
                    <div>
                      <p className="text-[13px] font-medium">{w.title}</p>
                      <p className="text-[11px] text-ink/45">{w.tag}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Award({ title, sub }) {
  return (
    <div className="flex-1 rounded-xl p-3 ring-1 ring-black/5">
      <span className="text-[14px]">🏆</span>
      <p className="mt-1 text-[10px] font-medium leading-tight">{title}</p>
      <p className="mt-1.5 flex items-center gap-1 text-[8px] text-ink/40">
        <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-tang text-[7px] font-bold text-white">L</span>
        {sub}
      </p>
    </div>
  );
}

export default function WorkServices() {
  const [open, setOpen] = useState(false);
  const area = useRef(null);
  const fine = useFinePointer();
  const collage = [
    { v: "finance", r: -10, x: "4%", y: 30, z: 1 },
    { v: "beauty", r: -3, x: "34%", y: 4, z: 3 },
    { v: "device", r: 8, x: "64%", y: 34, z: 2 },
  ];

  return (
    <section id="work" className="mx-auto grid max-w-6xl gap-4 px-5 py-10 md:grid-cols-[1.5fr_1fr]">
      <Reveal>
        <motion.div initial="rest" whileHover="hover" className="flex h-full flex-col overflow-hidden rounded-[22px] bg-white p-5 shadow-[0_20px_60px_-35px_rgba(0,0,0,.25)]">
          <div className="relative -mx-5 -mt-5 h-52 overflow-hidden bg-gradient-to-b min-[400px]:h-60 from-[#f3f0f4] to-white md:h-72">
            {collage.map((c, i) => (
              <motion.div
                key={c.v}
                className="absolute top-4 w-[32%]"
                style={{ left: c.x, zIndex: c.z }}
                variants={{
                  rest: { rotate: c.r, y: c.y },
                  hover: { rotate: c.r * 0.4, y: c.y - 14, transition: { duration: 0.6, ease, delay: i * 0.05 } },
                }}
              >
                <WorkArt variant={c.v} className="aspect-[4/5] rounded-2xl shadow-[0_25px_50px_-20px_rgba(0,0,0,.45)]" />
              </motion.div>
            ))}
          </div>
          <div className="mt-5 flex gap-3">
            <Award title={<>Fintech Product<br />of the Year</>} sub="Launchpad" />
            <Award title={<>Remote Work Product<br />of the Year</>} sub="Launchpad" />
          </div>
          <h3 className="mt-6 text-[17px] font-medium tracking-tight">Recent work</h3>
          <p className="mt-1 text-[12px] text-ink/45">We&apos;re talking &quot;Product of the Year&quot; good.</p>
          <button
            onClick={() => setOpen(true)}
            className="group mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-[11px] font-medium text-white transition hover:gap-2.5 active:scale-95"
          >
            See recent work
            <ArrowUpRight className="h-3 w-3 transition group-hover:rotate-45" />
          </button>
        </motion.div>
      </Reveal>

      <Reveal delay={0.12}>
        <div ref={area} className="relative flex h-full min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-[22px] bg-white p-6 text-center shadow-[0_20px_60px_-35px_rgba(0,0,0,.25)]">
          <motion.div
            className="absolute -left-12 top-6"
            animate={{ y: [0, 14, 0], rotate: [0, 30, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Smiley color="#ff2e88" face="#ffd21f" className="h-28 w-28" />
          </motion.div>
          <motion.div
            className="absolute -right-12 top-[45%]"
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <Smiley color="#2f3cff" face="#ffffff" className="h-24 w-24" blinkDelay={1.5} />
          </motion.div>
          <div className="relative flex max-w-[280px] flex-wrap justify-center gap-x-2 gap-y-2.5">
            {services.map((s, i) => (
              <motion.span
                key={s}
                drag={fine}
                dragConstraints={area}
                dragSnapToOrigin
                dragElastic={0.4}
                whileDrag={{ scale: 1.15, rotate: i % 2 ? 6 : -6, zIndex: 10 }}
                whileHover={{ y: -3 }}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: i * 0.03 }}
                className="cursor-grab select-none rounded-full bg-[#f4f2f5] px-2.5 py-1 text-[10px] ring-1 ring-black/[.04] active:cursor-grabbing"
              >
                {s}
              </motion.span>
            ))}
          </div>
          <p className="mt-3 font-mono text-[8px] uppercase tracking-widest text-ink/30 pointer-coarse:hidden">drag us around</p>
          <h3 className="mt-8 text-[20px] font-medium leading-tight tracking-tight">
            Apps, websites,
            <br />
            logos & more
          </h3>
          <p className="mt-2 text-[12px] text-ink/45">
            All the things you need
            <br />
            under one roof.
          </p>
        </div>
      </Reveal>

      <WorkModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
