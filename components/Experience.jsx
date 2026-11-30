"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, animate } from "framer-motion";
import Lenis from "lenis";
import { brand } from "@/lib/content";
import { Smiley, ease } from "./ui";

/** Seconds the intro takes — hero/nav animations wait for this. */
export const INTRO = 1.75;

function Preloader() {
  const [show, setShow] = useState(true);
  const bar = useRef(null);
  const count = useRef(null);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    // Write progress straight to the DOM — no React re-render per frame.
    const c = animate(0, 100, {
      duration: 1.3,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        const n = Math.round(v);
        if (bar.current) bar.current.style.transform = `scaleX(${n / 100})`;
        if (count.current) count.current.textContent = String(n).padStart(3, "0");
      },
    });
    const t = setTimeout(() => {
      setShow(false);
      document.documentElement.style.overflow = "";
    }, 1450);
    return () => {
      c.stop();
      clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-white"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 14 }}
          >
            <Smiley className="h-20 w-20" color="#ffd21f" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, ease, duration: 0.6 }}
            className="mt-5 text-[22px] font-semibold tracking-[-0.04em]"
          >
            {brand.name}
          </motion.p>
          <div className="mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
            <div
              ref={bar}
              className="h-full origin-left rounded-full bg-gradient-to-r from-sun via-rose to-volt"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <p ref={count} className="mt-3 font-mono text-[10px] tabular-nums text-white/40">
            000
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -80 } });
    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
  return null;
}

/**
 * Flags top-level page blocks that are offscreen with [data-offscreen], which
 * pauses every CSS animation inside them (see globals.css). One observer for
 * the whole page instead of per-component work.
 */
function PauseOffscreen() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );
    const targets = document.querySelectorAll("main > *, footer");
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

export default function Experience() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <PauseOffscreen />
    </>
  );
}
