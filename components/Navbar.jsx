"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useSpring } from "framer-motion";
import { Phone } from "lucide-react";
import { Logo, ease } from "./ui";
import { INTRO } from "./Experience";

export default function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setIntro(false), (INTRO + 0.8) * 1000);
    return () => clearTimeout(t);
  }, []);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 24);
    setHidden(v > 400 && v > prev + 4);
    if (v < prev - 4) setHidden(false);
  });

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-sun via-rose to-volt"
        style={{ scaleX: progress }}
      />
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: hidden ? -90 : 0, opacity: 1 }}
        transition={{ duration: intro ? 0.8 : 0.5, ease, delay: intro ? INTRO + 0.1 : 0 }}
        className="fixed inset-x-0 top-0 z-50 px-2 pt-3 sm:px-3"
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 sm:px-4 md:px-5 ${
            scrolled ? "bg-white/70 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.15)] ring-1 ring-black/5 backdrop-blur-xl" : ""
          }`}
        >
          <Logo />
          <div className="flex items-center gap-1.5 text-[12px]">
            <a
              href="#login"
              className="hidden rounded-full bg-white/80 px-3.5 py-1.5 ring-1 ring-black/5 transition hover:bg-white sm:inline-block"
            >
              Login
            </a>
            <a
              href="#book"
              aria-label="Book a call"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-2 ring-1 ring-black/5 transition hover:bg-white min-[400px]:px-3.5 min-[400px]:py-1.5"
            >
              <Phone className="h-3 w-3" strokeWidth={2.5} />
              <span className="hidden min-[400px]:inline">Book a call</span>
            </a>
            <a
              href="#pricing"
              className="whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,.2)] transition hover:scale-[1.04] hover:bg-black active:scale-95"
            >
              See pricing
            </a>
          </div>
        </nav>
      </motion.header>
    </>
  );
}
