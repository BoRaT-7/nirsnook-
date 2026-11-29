import { useId } from "react";
import { getDesign, woodGrain, type BoardKind, type FontKind } from "@/lib/designs";

const BOARDS: Record<BoardKind, { a: string; b: string; frameA: string; frameB: string }> = {
  dark: { a: "#4e311e", b: "#22140b", frameA: "#6a4023", frameB: "#2c180c" },
  walnut: { a: "#80502c", b: "#472814", frameA: "#3e2210", frameB: "#1f1007" },
  light: { a: "#dcb98f", b: "#b0814f", frameA: "#7a4a26", frameB: "#4b2a14" },
  round: { a: "#9a6a3e", b: "#5e391b", frameA: "#4a2a14", frameB: "#2a160a" },
};

const FONTS: Record<FontKind, string> = {
  script: "var(--font-dancing), cursive",
  serif: "var(--font-playfair), Georgia, serif",
  arabic: "var(--font-amiri), serif",
  sans: "var(--font-poppins), sans-serif",
};

type Props = {
  design: string;
  className?: string;
  title?: string;
  /** Draw threads one by one (used in the "Watch Video" modal). */
  animated?: boolean;
  /** Hide the wooden frame — just the board. */
  frameless?: boolean;
  /** Crop to fill a non-square container (like object-fit: cover). */
  cover?: boolean;
};

export function StringArt({ design, className, title, animated = false, frameless = false, cover = false }: Props) {
  const uid = "sa" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const d = getDesign(design);
  const board = BOARDS[d.board];
  const round = d.board === "round";
  const grain = woodGrain(design.length * 7 + design.charCodeAt(0), round);
  const inset = frameless ? 0 : 8;
  // Animated mode: each thread starts 6ms after the previous one, across all layers.
  const STEP = 6;
  const layerStart: number[] = [];
  let totalThreads = 0;
  for (const l of d.layers) {
    layerStart.push(totalThreads);
    if (l.type === "threads") totalThreads += l.lines.length;
  }
  const delayEnd = totalThreads * STEP;

  return (
    <svg
      viewBox="0 0 200 200"
      preserveAspectRatio={cover ? "xMidYMid slice" : undefined}
      className={className}
      role="img"
      aria-label={title ?? `${design} string art`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${uid}-wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={board.a} />
          <stop offset="1" stopColor={board.b} />
        </linearGradient>
        <linearGradient id={`${uid}-frame`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={board.frameA} />
          <stop offset="1" stopColor={board.frameB} />
        </linearGradient>
        <radialGradient id={`${uid}-vig`} cx="0.45" cy="0.4" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.4" />
        </radialGradient>
        <clipPath id={`${uid}-clip`}>
          {round ? (
            <circle cx="100" cy="100" r={100 - inset} />
          ) : (
            <rect x={inset} y={inset} width={200 - inset * 2} height={200 - inset * 2} rx="2" />
          )}
        </clipPath>
        {d.layers.map((l, i) =>
          l.type === "text" ? (
            <pattern key={i} id={`${uid}-weave${i}`} width="3" height="3" patternUnits="userSpaceOnUse">
              <path d="M0 0L3 3M3 0L0 3" stroke={l.layer.color} strokeWidth="0.55" />
            </pattern>
          ) : null,
        )}
      </defs>

      {/* frame */}
      {!frameless &&
        (round ? (
          <circle cx="100" cy="100" r="100" fill={`url(#${uid}-frame)`} />
        ) : (
          <rect width="200" height="200" rx="5" fill={`url(#${uid}-frame)`} />
        ))}

      {/* board + grain */}
      <g clipPath={`url(#${uid}-clip)`}>
        <rect width="200" height="200" fill={`url(#${uid}-wood)`} />
        <g stroke="#000" strokeOpacity="0.16" strokeWidth="0.6" fill="none">
          {grain.paths.map((p, i) => (
            <path key={i} d={p} />
          ))}
        </g>
        <g stroke="#fff" strokeOpacity="0.05" strokeWidth="1.2" fill="none" transform="translate(0 4)">
          {grain.paths.filter((_, i) => i % 3 === 0).map((p, i) => (
            <path key={i} d={p} />
          ))}
        </g>
        <rect width="200" height="200" fill={`url(#${uid}-vig)`} />
      </g>
      {!frameless && !round && (
        <rect x={inset} y={inset} width={200 - inset * 2} height={200 - inset * 2} fill="none" stroke="#000" strokeOpacity="0.35" />
      )}

      {/* artwork */}
      <g strokeLinecap="round" fill="none">
        {d.layers.map((l, i) => {
          if (l.type === "threads") {
            if (!animated) {
              return <path key={i} d={l.d} stroke={l.color} strokeWidth={l.width} strokeOpacity={l.opacity} />;
            }
            return (
              <g key={i} stroke={l.color} strokeWidth={l.width} strokeOpacity={l.opacity}>
                {l.lines.map(([a, b, c, e], j) => (
                  <path
                    key={j}
                    d={`M${a.toFixed(1)} ${b.toFixed(1)}L${c.toFixed(1)} ${e.toFixed(1)}`}
                    pathLength={1}
                    className="thread-anim"
                    style={{ animationDelay: `${(layerStart[i] + j) * STEP}ms` }}
                  />
                ))}
              </g>
            );
          }
          if (l.type === "nails") {
            return (
              <path
                key={i}
                d={l.d}
                fill="#ddd6cb"
                stroke="#5d5249"
                strokeWidth="0.25"
                className={animated ? "nail-anim" : undefined}
              />
            );
          }
          if (l.type === "poly") {
            return <path key={i} d={l.d} fill={l.fill} fillOpacity="0.85" />;
          }
          const t = l.layer;
          return (
            <text
              key={i}
              x={t.x}
              y={t.y}
              textAnchor="middle"
              fontSize={t.size}
              fontWeight={t.weight ?? 600}
              letterSpacing={t.spacing}
              transform={t.rotate ? `rotate(${t.rotate} ${t.x} ${t.y})` : undefined}
              style={{
                fontFamily: FONTS[t.font],
                ...(animated ? { animationDelay: `${delayEnd + 200}ms` } : {}),
              }}
              fill={`url(#${uid}-weave${i})`}
              stroke={t.color}
              strokeWidth="0.9"
              strokeLinejoin="round"
              className={animated ? "nail-anim" : undefined}
            >
              {t.text}
            </text>
          );
        })}
      </g>
    </svg>
  );
}
