"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { CircleCheck, Pause } from "lucide-react";
import { brand, pricing } from "@/lib/content";
import Mesh from "./Mesh";
import { Eyebrow, Magnetic, Reveal, Smiley, SplitHeading, StartPill, ease, useFinePointer } from "./ui";

function AnimatedNumber({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const prev = useRef(0);

  useEffect(() => {
    if (!inView) return;
    // Tween writes text directly — no React re-render per frame.
    const c = animate(prev.current, value, {
      duration: 1.2,
      ease,
      onUpdate: (v) => {
        prev.current = v;
        if (ref.current) ref.current.textContent = `$${Math.round(v).toLocaleString()}`;
      },
    });
    return () => c.stop();
  }, [value, inView]);

  return <span ref={ref}>$0</span>;
}

function MemberCard() {
  const faces = [
    { c: "#ff2e88", f: "#ffd21f", x: "6%", y: "10%" },
    { c: "#ffd21f", f: "#121212", x: "38%", y: "4%" },
    { c: "#ff6a13", f: "#121212", x: "64%", y: "22%" },
    { c: "#121212", f: "#ffffff", x: "4%", y: "52%" },
    { c: "#ffd21f", f: "#121212", x: "34%", y: "44%" },
    { c: "#ff4a1c", f: "#ffd21f", x: "62%", y: "60%" },
  ];
  const fine = useFinePointer();
  return (
    <motion.div
      drag={fine}
      dragSnapToOrigin
      dragElastic={0.5}
      initial={{ rotate: -24, y: -40, opacity: 0 }}
      whileInView={{ rotate: -12, y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 90, damping: 12, delay: 0.2 }}
      whileHover={{ rotate: -4, scale: 1.04, transition: { type: "spring", stiffness: 200, damping: 14 } }}
      className="absolute -top-10 left-3 z-10 w-[74%] rounded-[20px] shadow-[0_40px_60px_-25px_rgba(80,0,120,.6)] sm:-left-6 sm:w-[78%] md:-left-10 md:-top-14"
    >
      <Mesh palette="hero" className="aspect-[1.55] rounded-[20px]">
      {faces.map((f, i) => (
        <div
          key={i}
          className="idle-sway absolute w-[36%]"
          style={{ left: f.x, top: f.y, "--dur": `${(4 + i) / 2}s`, "--r1": `${i % 2 ? 8 : -8}deg` }}
        >
          <Smiley color={f.c} face={f.f} className="w-full" blinkDelay={i * 0.5} />
        </div>
      ))}
      <span className="absolute bottom-3 left-4 rotate-[-28deg] font-mono text-[8px] tracking-[0.2em] text-white/90">MONTHLY CLUB</span>
      </Mesh>
    </motion.div>
  );
}

export default function Pricing() {
  const [plan, setPlan] = useState("monthly");
  const price = pricing[plan];

  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 md:py-20">
      <div className="text-center">
        <Eyebrow>Pricing</Eyebrow>
        <SplitHeading
          className="mt-5 text-[34px] leading-[0.98] tracking-[-0.045em] min-[380px]:text-[40px] md:text-[58px]"
          segments={["One subscription,", "\n", { text: "endless possibilities" }]}
        />
      </div>

      <div className="mt-16 grid gap-4 md:mt-20 md:grid-cols-[1fr_1.15fr]">
        <Reveal className="relative">
          <div className="relative flex h-full min-h-[360px] flex-col justify-end rounded-[26px] bg-white p-6 shadow-[0_20px_60px_-35px_rgba(0,0,0,.25)]">
            <MemberCard />
            <StartPill className="w-fit" />
            <h3 className="mt-3 text-[34px] leading-[0.95] tracking-[-0.04em]">
              Join
              <br />
              {brand.name}
            </h3>
            <p className="mt-3 text-[12px] text-ink/45">Limited spots each month — no contracts, ever.</p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative isolate h-full overflow-hidden rounded-[26px] bg-[#121212] p-6 text-white shadow-[0_30px_70px_-30px_rgba(0,0,0,.7),inset_0_1px_0_rgba(255,255,255,.08)] md:p-8">
            <div aria-hidden className="absolute -right-36 -top-36 -z-10 h-[384px] w-[384px] rounded-full bg-[radial-gradient(closest-side,rgba(255,106,19,.25),rgba(255,106,19,.12)_55%,transparent)]" style={{ animation: "drift-b 14s ease-in-out infinite" }} />
            <div aria-hidden className="absolute -bottom-44 left-0 -z-10 h-[384px] w-[384px] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,.25),rgba(124,58,237,.12)_55%,transparent)]" style={{ animation: "drift-a 18s ease-in-out infinite" }} />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[18px] font-medium">Monthly Club</h3>
              <div className="relative flex rounded-full bg-white/[.07] p-1 text-[10px]">
                {[
                  { k: "monthly", l: "Monthly" },
                  { k: "quarterly", l: "Quarterly −10%" },
                ].map((o) => (
                  <button
                    key={o.k}
                    onClick={() => setPlan(o.k)}
                    className={`relative z-10 rounded-full px-3 py-1 transition ${plan === o.k ? "text-ink" : "text-white/60 hover:text-white"}`}
                  >
                    {plan === o.k && (
                      <motion.span layoutId="plan-pill" className="absolute inset-0 -z-10 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                    )}
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-[44px] font-medium tracking-[-0.04em]">
                <AnimatedNumber value={price} />
                <span className="ml-1.5 text-[12px] font-normal tracking-normal text-white/50">/month</span>
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-white/35">
                {plan === "quarterly" ? `Billed $${(price * 3).toLocaleString()} every 3 months` : "Pause or cancel anytime"}
              </p>
            </div>

            <div className="relative mt-6 rounded-xl border border-white/10 p-4">
              <span className="absolute -top-2 left-3 bg-[#141414] px-1.5 font-mono text-[8px] uppercase tracking-widest text-white/40">Included</span>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-2 text-[11px] text-white/75 sm:grid-cols-2">
                {pricing.includes.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <span className="h-1 w-1 rounded-full bg-sun" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>

            <Magnetic className="mt-6">
              <a
                href="#book"
                className="group inline-flex items-center gap-3 rounded-xl bg-white/[.06] py-2 pl-2 pr-5 text-[12px] ring-1 ring-white/10 transition hover:bg-white/[.12]"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-tang transition group-hover:rotate-12">
                  <Smiley className="h-5 w-5" color="#ff6a13" />
                </span>
                Join today
              </a>
            </Magnetic>

            <motion.div
              className="pointer-events-none absolute -bottom-10 -right-8 w-32 md:w-40"
              initial={{ rotate: -40, y: 60 }}
              whileInView={{ rotate: -12, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 80, damping: 10, delay: 0.4 }}
            >
              <Smiley color="#ff8a00" face="#121212" className="w-full drop-shadow-[0_20px_30px_rgba(0,0,0,.5)]" />
            </motion.div>
          </div>
        </Reveal>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {[
          { I: Pause, t: "Pause anytime", d: "Temporarily pause your subscription anytime, no sweat." },
          { I: CircleCheck, t: "Try it for a week", d: "Not loving it after a week? Get 75% back, no questions asked." },
        ].map(({ I, t, d }, i) => (
          <Reveal key={t} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -3 }}
              className="rounded-[18px] border border-dashed border-ink/15 bg-white/30 p-5 transition hover:bg-white/60"
            >
              <p className="flex items-center gap-2 text-[13px] font-medium">
                <I className="h-4 w-4" strokeWidth={1.8} />
                {t}
              </p>
              <p className="mt-1.5 text-[11px] text-ink/45">{d}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
