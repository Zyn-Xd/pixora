/**
 * Liquid mesh-gradient surface: four large blurred colour blobs drifting
 * over a base colour, finished with film grain and a soft top sheen.
 *
 * Perf: blobs are soft radial gradients rather than `filter: blur()` layers
 * (no per-frame GPU blur), and no permanent `will-change` — the browser
 * promotes them only while animating. Animations pause offscreen via the
 * global [data-offscreen] rule.
 */
export const palettes = {
  sun: { base: "#ffb300", blobs: ["#fff35c", "#ff7a00", "#ffd000", "#ff4d6d"] },
  ocean: { base: "#2b2dff", blobs: ["#ff5ce1", "#4f86ff", "#1412c9", "#b13bff"] },
  ember: { base: "#ff4a1c", blobs: ["#ff2e88", "#ffb21f", "#ff6a13", "#c4004f"] },
  hero: { base: "#9b3bff", blobs: ["#ff4fd8", "#ff8a1a", "#3b5bff", "#ff2e88"] },
  lime: { base: "#0fc768", blobs: ["#d4ff3b", "#00b3ff", "#05a35a", "#ff4fd8"] },
  fire: { base: "#ff2a2a", blobs: ["#ff9a00", "#ff2e88", "#a3004f", "#ffcc00"] },
  grape: { base: "#5b21ff", blobs: ["#ff4fd8", "#00d4ff", "#2b0fb0", "#ff8a1a"] },
};

const spots = [
  { l: "-20%", t: "-25%", s: "85%", a: "drift-a 16s" },
  { l: "45%", t: "-20%", s: "80%", a: "drift-b 19s" },
  { l: "-15%", t: "45%", s: "90%", a: "drift-c 21s" },
  { l: "50%", t: "50%", s: "70%", a: "drift-d 17s" },
];

export default function Mesh({ palette = "sun", className = "", children, offset = 0, style, ...rest }) {
  const p = palettes[palette] ?? palettes.sun;
  return (
    <div className={`relative isolate overflow-hidden ${className}`} style={{ background: p.base, ...style }} {...rest}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {spots.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: s.l,
              top: s.t,
              width: s.s,
              height: s.s,
              background: `radial-gradient(circle closest-side, ${p.blobs[i]} 0%, ${p.blobs[i]}d9 30%, ${p.blobs[i]}66 62%, ${p.blobs[i]}1a 85%, transparent 100%)`,
              animation: `${s.a} ease-in-out infinite`,
              animationDelay: `${offset - i * 2}s`,
            }}
          />
        ))}
        {/* sheen */}
        <span className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,.28)_0%,transparent_38%)]" />
        {/* grain */}
        <span
          className="absolute inset-0 opacity-[.22] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
        {/* inner edge light */}
        <span className="absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_rgba(255,255,255,.35),inset_0_-30px_60px_-30px_rgba(0,0,0,.25)]" />
      </div>
      {children}
    </div>
  );
}
