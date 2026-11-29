import Link from "next/link";
import type { SVGProps } from "react";

/** Logo heart drawn as string art: nails around a heart with crossing threads. */
export function LogoHeart({ className }: { className?: string }) {
  const pts: [number, number][] = [];
  const n = 26;
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    pts.push([
      32 + 16 * Math.sin(t) ** 3 * 1.7,
      30 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 1.7,
    ]);
  }
  const f = (v: number) => v.toFixed(1);
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i * 7 + 5) % n];
    const c = pts[(i + 9) % n];
    d += `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}M${f(a[0])} ${f(a[1])}L${f(c[0])} ${f(c[1])}`;
  }
  const outline = pts.map(([x, y], i) => `${i ? "L" : "M"}${f(x)} ${f(y)}`).join("") + "Z";
  return (
    <svg viewBox="0 0 64 60" className={className} aria-hidden>
      <path d={outline} fill="#e63a3a" fillOpacity="0.12" stroke="#d62b2b" strokeWidth="1.6" strokeLinejoin="round" />
      <path d={d} stroke="#d62b2b" strokeWidth="0.6" fill="none" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={f(x)} cy={f(y)} r="0.9" fill="#7a1e14" />
      ))}
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2" aria-label="StringArt home">
      <LogoHeart className="h-11 w-12 shrink-0 transition-transform group-hover:scale-105" />
      <span className="leading-none">
        <span className={`block font-script text-[28px] font-bold ${light ? "text-white" : "text-ink"}`}>
          String<span className="text-brand-light">Art</span>
        </span>
        <span className={`mt-0.5 block text-[10px] tracking-wide ${light ? "text-white/70" : "text-muted"}`}>
          Crafted with · <span className="font-script text-xs font-bold">Love</span> ♡
        </span>
      </span>
    </Link>
  );
}

type IconProps = SVGProps<SVGSVGElement>;

export const FacebookIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
  </svg>
);
export const InstagramIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const YoutubeIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
  </svg>
);
export const PinterestIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.8 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.9 0-2.5-1.8-4.3-4.4-4.3a4.6 4.6 0 0 0-4.8 4.6c0 .9.3 1.9.8 2.4l.1.4-.3 1.1c0 .2-.2.3-.4.2-1.3-.6-2.2-2.6-2.2-4.2 0-3.4 2.5-6.6 7.2-6.6 3.8 0 6.7 2.7 6.7 6.3 0 3.8-2.4 6.8-5.7 6.8-1.1 0-2.2-.6-2.5-1.3l-.7 2.6c-.3 1-1 2.2-1.4 2.9A10 10 0 1 0 12 2Z" />
  </svg>
);

export const SOCIALS = [
  { name: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { name: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { name: "YouTube", href: "https://youtube.com", Icon: YoutubeIcon },
  { name: "Pinterest", href: "https://pinterest.com", Icon: PinterestIcon },
];

/** A leafy sprig used as decoration in corners. */
export function LeafSprig({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M10 110 C40 80 70 50 112 8" stroke="#5c7a2e" strokeWidth="2" fill="none" />
      {[
        [28, 92, -30],
        [42, 76, 40],
        [56, 64, -35],
        [70, 48, 45],
        [84, 36, -30],
        [98, 22, 40],
      ].map(([x, y, r], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx="15"
          ry="6.5"
          transform={`rotate(${r} ${x} ${y})`}
          fill={i % 2 ? "#6f9a35" : "#4f7d28"}
        />
      ))}
    </svg>
  );
}

/** Potted plant illustration for the hero. */
export function Plant({ className }: { className?: string }) {
  const leaves = [
    [60, 70, -60, 34],
    [60, 66, -25, 40],
    [60, 64, 10, 42],
    [60, 66, 45, 38],
    [60, 70, 75, 30],
    [58, 72, -95, 26],
    [62, 72, 105, 24],
  ];
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden>
      {leaves.map(([x, y, r, len], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y + 30})`}>
          <path d={`M${x} ${y + 30} Q${x - 14} ${y + 30 - len / 2} ${x} ${y + 30 - len * 1.6} Q${x + 14} ${y + 30 - len / 2} ${x} ${y + 30}Z`} fill={i % 2 ? "#4e8a2f" : "#3d7426"} />
          <path d={`M${x} ${y + 30} L${x} ${y + 30 - len * 1.5}`} stroke="#2e5a1c" strokeWidth="0.8" />
        </g>
      ))}
      <path d="M32 104 H88 L82 152 Q60 158 38 152Z" fill="#f3ece2" />
      <path d="M32 104 H88 L87 112 H33Z" fill="#e2d6c6" />
    </svg>
  );
}
