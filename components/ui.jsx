"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { brand } from "@/lib/content";

export const ease = [0.22, 1, 0.36, 1];

/** True only on mouse/trackpad devices. Used to switch off drag on touch screens so it doesn't block page scrolling. */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setFine(mq.matches);
    const on = (e) => setFine(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return fine;
}

/**
 * setInterval that only ticks while `ref` is on screen and the tab is visible,
 * so idle carousels/demos don't keep re-rendering React in the background.
 */
export function useVisibleInterval(ref, callback, ms, enabled = true) {
  const inView = useInView(ref, { margin: "100px" });
  const cb = useRef(callback);
  cb.current = callback;
  useEffect(() => {
    if (!inView || !enabled) return;
    const t = setInterval(() => {
      if (!document.hidden) cb.current();
    }, ms);
    return () => clearInterval(t);
  }, [inView, enabled, ms]);
}

function mix(hex, target, amt) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  const t = target === "w" ? 255 : 0;
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => Math.round(c + (t - c) * amt));
  return `rgb(${ch.join(",")})`;
}

/** Glossy 3D smiley. Eyes blink on a loop. */
export function Smiley({ color = "#FFD21F", face = "#121212", className = "", blinkDelay = 0, flat = false }) {
  const id = `s${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const dark = color === "#121212" || color === "#000";
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}b`} cx="34%" cy="28%" r="78%">
          <stop offset="0" stopColor={mix(color, "w", dark ? 0.32 : 0.38)} />
          <stop offset=".5" stopColor={color} />
          <stop offset="1" stopColor={mix(color, "b", dark ? 0.3 : 0.28)} />
        </radialGradient>
        <radialGradient id={`${id}h`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="49" fill={flat ? color : `url(#${id}b)`} />
      {!flat && (
        <>
          <ellipse cx="34" cy="22" rx="20" ry="10" fill={`url(#${id}h)`} transform="rotate(-28 34 22)" opacity=".75" />
          <circle cx="50" cy="50" r="48.5" fill="none" stroke={mix(color, "b", 0.4)} strokeOpacity=".25" />
        </>
      )}
      {/* embossed light edge under features */}
      {!flat && (
        <g transform="translate(0 1.8)" opacity=".35">
          <rect x="31" y="31" width="8" height="16" rx="4" fill="#fff" />
          <rect x="61" y="31" width="8" height="16" rx="4" fill="#fff" />
          <path d="M27 58 Q50 84 73 58" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" />
        </g>
      )}
      <g
        className="animate-blink"
        style={{ transformBox: "fill-box", transformOrigin: "center", animationDelay: `${blinkDelay}s` }}
      >
        <rect x="31" y="30" width="8" height="16" rx="4" fill={face} />
        <rect x="61" y="30" width="8" height="16" rx="4" fill={face} />
      </g>
      <path d="M27 58 Q50 84 73 58" stroke={face} strokeWidth="8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Rounded-square sticker with a smiley, like the hero card cluster. */
export function Sticker({ bg, color, face, className = "", blinkDelay = 0 }) {
  return (
    <div
      className={`relative grid place-items-center overflow-hidden rounded-[24%] shadow-[0_14px_24px_-8px_rgba(0,0,0,.45),inset_0_2px_0_rgba(255,255,255,.45),inset_0_-6px_12px_rgba(0,0,0,.18)] ${className}`}
      style={{ background: `linear-gradient(150deg, ${mix(bg, "w", 0.25)} 0%, ${bg} 50%, ${mix(bg, "b", 0.2)} 100%)` }}
    >
      <Smiley color={color} face={face} className="h-[74%] w-[74%]" blinkDelay={blinkDelay} />
    </div>
  );
}

export function Logo({ dark = false, className = "" }) {
  return (
    <a href="#top" className={`group inline-flex items-center gap-1.5 ${className}`} aria-label={`${brand.name} home`}>
      <motion.svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.8, ease }}
      >
        <path d="M4 9 Q12 22 20 9" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      </motion.svg>
      <span className={`text-[17px] font-semibold tracking-[-0.04em] ${dark ? "text-white" : "text-ink"}`}>
        {brand.name}
      </span>
    </a>
  );
}

/** Fade + rise into view. */
export function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Tag>
  );
}

/** Word-by-word headline reveal. Pass segments: strings or {text, serif:true}. */
export function SplitHeading({ segments, className = "", as = "h2", delay = 0 }) {
  const Tag = motion[as];
  let i = 0;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {segments.map((seg, si) => {
        if (seg === "\n") return <br key={`br-${si}`} />;
        const isSerif = typeof seg === "object";
        const words = (isSerif ? seg.text : seg).split(" ").filter(Boolean);
        return words.map((w) => {
          i += 1;
          return (
            <span key={`${si}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className={`inline-block ${isSerif ? "font-serif italic tracking-[-0.02em]" : ""}`}
                variants={{
                  hidden: { y: "110%", rotate: 4 },
                  show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease } },
                }}
              >
                {w}
              </motion.span>
              {" "}
            </span>
          );
        });
      })}
    </Tag>
  );
}

export function Eyebrow({ children, className = "" }) {
  return (
    <p className={`font-mono text-[10px] uppercase tracking-[0.22em] text-ink/50 ${className}`}>{children}</p>
  );
}

export function StartPill({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-[10px] font-medium text-white ${className}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-sun opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-sun" />
      </span>
      Start today
    </span>
  );
}

/** Magnetic hover button wrapper. */
export function Magnetic({ children, strength = 0.25, className = "" }) {
  return (
    <motion.div
      className={`inline-block ${className}`}
      whileHover="hover"
      onMouseMove={(e) => {
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * strength;
        const y = (e.clientY - r.top - r.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translate(0,0)";
      }}
      style={{ transition: "transform .35s cubic-bezier(.22,1,.36,1)" }}
    >
      {children}
    </motion.div>
  );
}
