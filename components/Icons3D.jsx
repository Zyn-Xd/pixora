"use client";

import { useId } from "react";

/** Glossy "clay" icons drawn in SVG — white bodies, tinted shading, specular highlight. */
function Defs({ id, tint }) {
  return (
    <defs>
      <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.55" stopColor="#f6f3f8" />
        <stop offset="1" stopColor={tint} />
      </linearGradient>
      <linearGradient id={`${id}-acc`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={tint} stopOpacity=".55" />
        <stop offset="1" stopColor={tint} />
      </linearGradient>
      <radialGradient id={`${id}-spec`} cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#fff" stopOpacity=".95" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

const shapes = {
  kanban: (id) => (
    <>
      <rect x="14" y="16" width="72" height="68" rx="18" fill={`url(#${id}-body)`} />
      <rect x="26" y="30" width="18" height="40" rx="6" fill={`url(#${id}-acc)`} />
      <rect x="50" y="30" width="18" height="26" rx="6" fill={`url(#${id}-acc)`} opacity=".75" />
      <ellipse cx="38" cy="24" rx="18" ry="5" fill={`url(#${id}-spec)`} />
    </>
  ),
  lock: (id) => (
    <>
      <path d="M32 46 V34 a18 18 0 0 1 36 0 V46" stroke={`url(#${id}-body)`} strokeWidth="11" fill="none" strokeLinecap="round" />
      <rect x="18" y="42" width="64" height="46" rx="16" fill={`url(#${id}-body)`} />
      <circle cx="50" cy="61" r="6" fill={`url(#${id}-acc)`} />
      <rect x="47" y="63" width="6" height="12" rx="3" fill={`url(#${id}-acc)`} />
      <ellipse cx="40" cy="48" rx="16" ry="4" fill={`url(#${id}-spec)`} />
    </>
  ),
  zap: (id) => (
    <>
      <path d="M56 8 L22 56 H46 L40 92 L78 40 H54 Z" fill={`url(#${id}-body)`} stroke={`url(#${id}-body)`} strokeWidth="6" strokeLinejoin="round" />
      <path d="M52 22 L34 48" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
    </>
  ),
  star: (id) => (
    <>
      <path
        d="M50 12 L61 36 L87 39 L67 57 L73 83 L50 70 L27 83 L33 57 L13 39 L39 36 Z"
        fill={`url(#${id}-body)`}
        stroke={`url(#${id}-body)`}
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <ellipse cx="44" cy="34" rx="10" ry="4" fill={`url(#${id}-spec)`} transform="rotate(-20 44 34)" />
    </>
  ),
  layers: (id) => (
    <>
      <path d="M50 58 L86 70 L50 84 L14 70 Z" fill={`url(#${id}-acc)`} stroke={`url(#${id}-acc)`} strokeWidth="6" strokeLinejoin="round" />
      <path d="M50 40 L86 52 L50 66 L14 52 Z" fill={`url(#${id}-body)`} opacity=".85" stroke="#fff" strokeOpacity=".6" strokeWidth="6" strokeLinejoin="round" />
      <path d="M50 18 L86 32 L50 46 L14 32 Z" fill={`url(#${id}-body)`} stroke={`url(#${id}-body)`} strokeWidth="6" strokeLinejoin="round" />
      <ellipse cx="46" cy="28" rx="14" ry="3.5" fill={`url(#${id}-spec)`} />
    </>
  ),
  sparkles: (id) => (
    <>
      <path d="M44 14 C47 38 52 43 76 46 C52 49 47 54 44 80 C41 54 36 49 12 46 C36 43 41 38 44 14 Z" fill={`url(#${id}-body)`} />
      <path d="M76 12 C77 22 79 24 88 25 C79 26 77 28 76 38 C75 28 73 26 64 25 C73 24 75 22 76 12 Z" fill={`url(#${id}-acc)`} />
      <path d="M74 62 C75 69 76 70 82 71 C76 72 75 73 74 80 C73 73 72 72 66 71 C72 70 73 69 74 62 Z" fill={`url(#${id}-body)`} />
    </>
  ),
};

export default function Icon3D({ name, tint = "#ff9a3d", className = "" }) {
  const id = `i${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 100 100" className={className} style={{ filter: `drop-shadow(0 14px 14px ${tint}88) drop-shadow(0 3px 3px rgba(0,0,0,.18))` }} aria-hidden>
      <Defs id={id} tint={tint} />
      {shapes[name]?.(id)}
    </svg>
  );
}
