/**
 * Procedural string-art engine.
 *
 * Every product image on the site is generated here: shapes are outlined with
 * "nails", then filled with straight "threads" between nails (only threads that
 * stay inside the shape are kept), all on a wooden board. Everything is seeded
 * and deterministic so server and client render identical SVG.
 */

export type Pt = [number, number];
export type BoardKind = "dark" | "walnut" | "light" | "round";
export type FontKind = "script" | "serif" | "arabic" | "sans";

type FillLayer = {
  kind: "fill";
  poly: Pt[];
  color: string;
  nails?: number;
  threads?: number;
  seed?: number;
  outline?: boolean;
  width?: number;
};
type FanLayer = { kind: "fan"; poly: Pt[]; hub: Pt; color: string; nails?: number };
type LinesLayer = { kind: "lines"; segs: [Pt, Pt][]; color: string; width?: number; nails?: boolean };
type ChordLayer = { kind: "chord"; cx: number; cy: number; r: number; n: number; k: number; color: string };
type TextLayer = {
  kind: "text";
  text: string;
  x: number;
  y: number;
  size: number;
  font: FontKind;
  color: string;
  weight?: number;
  rotate?: number;
  spacing?: number;
};
type SparkleLayer = { kind: "sparkle"; x: number; y: number; r: number; color: string };

export type Layer = FillLayer | FanLayer | LinesLayer | ChordLayer | TextLayer | SparkleLayer;
export type DesignSpec = { board: BoardKind; layers: Layer[] };

/* ----------------------------- compiled output ---------------------------- */

export type CompiledLayer =
  | { type: "threads"; lines: number[][]; d: string; color: string; width: number; opacity: number }
  | { type: "nails"; d: string; count: number }
  | { type: "text"; layer: TextLayer }
  | { type: "poly"; d: string; fill: string };

export type CompiledDesign = { board: BoardKind; layers: CompiledLayer[] };

/* --------------------------------- helpers -------------------------------- */

export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function inside([x, y]: Pt, poly: Pt[]) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

/** Evenly re-sample a closed polygon into n points along its perimeter. */
function resample(poly: Pt[], n: number): Pt[] {
  const segs: number[] = [];
  let total = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    segs.push(len);
    total += len;
  }
  const out: Pt[] = [];
  const step = total / n;
  let seg = 0;
  let acc = 0;
  for (let k = 0; k < n; k++) {
    const target = k * step;
    while (acc + segs[seg] < target && seg < segs.length - 1) {
      acc += segs[seg];
      seg++;
    }
    const a = poly[seg];
    const b = poly[(seg + 1) % poly.length];
    const t = segs[seg] ? (target - acc) / segs[seg] : 0;
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
}

function nailPath(pts: Pt[], r = 1) {
  return pts.map(([x, y]) => `M${r1(x - r)} ${r1(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`).join("");
}

/** Thread paths are the bulk of every SVG; integer coordinates keep pages light and are visually identical. */
function linesPath(lines: number[][]) {
  const r = Math.round;
  return lines.map(([a, b, c, d]) => `M${r(a)} ${r(b)}L${r(c)} ${r(d)}`).join("");
}

function closedPath(pts: Pt[]) {
  return pts.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join("") + "Z";
}

/* ---------------------------------- shapes --------------------------------- */

export function heart(cx: number, cy: number, s: number, n = 120): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push([cx + x * s, cy - y * s]);
  }
  return pts;
}

export function ellipse(cx: number, cy: number, rx: number, ry: number, rotDeg = 0, n = 72): Pt[] {
  const rot = (rotDeg * Math.PI) / 180;
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const x = Math.cos(t) * rx;
    const y = Math.sin(t) * ry;
    pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return pts;
}

export function star(cx: number, cy: number, R: number, r: number, points = 5, rotDeg = -90): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < points * 2; i++) {
    const ang = ((rotDeg + (i * 180) / points) * Math.PI) / 180;
    const rad = i % 2 === 0 ? R : r;
    pts.push([cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad]);
  }
  return pts;
}

function crescent(cx: number, cy: number, R: number, r: number, d: number, rotDeg: number): Pt[] {
  const x = (d * d + R * R - r * r) / (2 * d);
  const y = Math.sqrt(Math.max(R * R - x * x, 0));
  const a = Math.atan2(y, x);
  const b = Math.atan2(y, x - d);
  const pts: Pt[] = [];
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const t = a + ((2 * Math.PI - 2 * a) * i) / steps;
    pts.push([Math.cos(t) * R, Math.sin(t) * R]);
  }
  for (let i = 1; i < steps; i++) {
    const t = 2 * Math.PI - b - ((2 * Math.PI - 2 * b) * i) / steps;
    pts.push([d + Math.cos(t) * r, Math.sin(t) * r]);
  }
  const rot = (rotDeg * Math.PI) / 180;
  return pts.map(([px, py]) => [cx + px * Math.cos(rot) - py * Math.sin(rot), cy + px * Math.sin(rot) + py * Math.cos(rot)]);
}

const rect = (x: number, y: number, w: number, h: number): Pt[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** Draw a polyline as thread segments; each edge is doubled with a tiny offset so it reads as wrapped thread. */
function edges(points: Pt[], closed = false): [Pt, Pt][] {
  const out: [Pt, Pt][] = [];
  const n = closed ? points.length : points.length - 1;
  for (let i = 0; i < n; i++) out.push([points[i], points[(i + 1) % points.length]]);
  return out;
}

const mirror = (segs: [Pt, Pt][], axis = 100): [Pt, Pt][] =>
  segs.map(([a, b]) => [
    [axis * 2 - a[0], a[1]],
    [axis * 2 - b[0], b[1]],
  ]);

/* --------------------------------- palette --------------------------------- */

const RED = "#e0262c";
const DEEP_RED = "#b5161d";
const PINK = "#ee6c8d";
const GOLD = "#e8b649";
const CREAM = "#f4ead8";
const WHITE = "#fbf6ee";
const GREEN = "#4f9b36";
const LIGHT_GREEN = "#8cc04b";
const ORANGE = "#f08a24";
const BLUE = "#3d8fd6";
const TEAL = "#2bb0b5";

/* --------------------------------- designs -------------------------------- */

const DESIGNS: Record<string, () => DesignSpec> = {
  heart: () => ({
    board: "dark",
    layers: [
      { kind: "fill", poly: heart(100, 92, 4.1), color: RED, nails: 64, threads: 260, seed: 3 },
      { kind: "fill", poly: heart(100, 92, 4.1), color: DEEP_RED, nails: 64, threads: 60, seed: 9, outline: false },
    ],
  }),

  "heart-pink": () => ({
    board: "walnut",
    layers: [
      { kind: "fill", poly: heart(100, 95, 3.9), color: PINK, nails: 60, threads: 240, seed: 21 },
      { kind: "fill", poly: heart(100, 95, 2.0), color: WHITE, nails: 36, threads: 50, seed: 5 },
    ],
  }),

  "heart-love": () => ({
    board: "dark",
    layers: [
      { kind: "fill", poly: heart(100, 72, 3.3), color: RED, nails: 58, threads: 240, seed: 7 },
      { kind: "text", text: "Love", x: 92, y: 168, size: 46, font: "script", color: WHITE, weight: 700, rotate: -6 },
      { kind: "fill", poly: heart(152, 160, 0.55, 40), color: WHITE, nails: 16, threads: 14, seed: 2 },
    ],
  }),

  "double-hearts": () => ({
    board: "dark",
    layers: [
      { kind: "fill", poly: heart(80, 88, 2.7), color: RED, nails: 50, threads: 170, seed: 11 },
      { kind: "fill", poly: heart(125, 112, 2.5), color: PINK, nails: 48, threads: 150, seed: 12 },
    ],
  }),

  tree: () => {
    const trunkTop: Pt[] = [
      [92, 118],
      [100, 114],
      [108, 118],
    ];
    const base: Pt[] = [
      [80, 172],
      [90, 168],
      [100, 166],
      [110, 168],
      [120, 172],
    ];
    const trunk: [Pt, Pt][] = [];
    for (const b of base) for (const t of trunkTop) trunk.push([b, t]);
    const tips: Pt[] = [
      [58, 92],
      [72, 74],
      [92, 64],
      [110, 64],
      [128, 74],
      [142, 92],
    ];
    const branches: [Pt, Pt][] = [];
    for (const tip of tips) {
      branches.push([trunkTop[1], tip]);
      branches.push([tip[0] < 100 ? trunkTop[0] : trunkTop[2], tip]);
    }
    return {
      board: "round",
      layers: [
        { kind: "fill", poly: ellipse(100, 82, 56, 44), color: GREEN, nails: 70, threads: 220, seed: 31 },
        { kind: "fill", poly: ellipse(70, 92, 26, 22), color: LIGHT_GREEN, nails: 30, threads: 60, seed: 32 },
        { kind: "fill", poly: ellipse(130, 92, 26, 22), color: LIGHT_GREEN, nails: 30, threads: 60, seed: 33 },
        { kind: "fill", poly: ellipse(100, 58, 30, 20), color: LIGHT_GREEN, nails: 30, threads: 60, seed: 34 },
        { kind: "lines", segs: [...trunk, ...branches], color: GOLD, width: 0.6, nails: true },
      ],
    };
  },

  lotus: () => {
    const layers: Layer[] = [];
    for (let i = 0; i < 7; i++) {
      const ang = -90 + (i - 3) * 28;
      const rad = (ang * Math.PI) / 180;
      layers.push({
        kind: "fill",
        poly: ellipse(100 + Math.cos(rad) * 34, 120 + Math.sin(rad) * 34, 34, 13, ang, 48),
        color: i % 2 ? "#f7a3b9" : PINK,
        nails: 34,
        threads: 70,
        seed: 40 + i,
      });
    }
    layers.push({ kind: "fill", poly: ellipse(100, 124, 16, 10), color: GOLD, nails: 20, threads: 30, seed: 49 });
    layers.push({
      kind: "lines",
      segs: [
        [
          [40, 160],
          [160, 160],
        ],
        [
          [55, 168],
          [145, 168],
        ],
      ],
      color: TEAL,
      width: 0.7,
      nails: true,
    });
    return { board: "dark", layers };
  },

  moon: () => ({
    board: "dark",
    layers: [
      { kind: "fill", poly: crescent(92, 100, 60, 52, 30, -35), color: GOLD, nails: 70, threads: 220, seed: 51 },
      { kind: "sparkle", x: 145, y: 62, r: 10, color: WHITE },
      { kind: "sparkle", x: 160, y: 110, r: 6, color: WHITE },
      { kind: "sparkle", x: 130, y: 150, r: 7, color: GOLD },
    ],
  }),

  mountain: () => ({
    board: "walnut",
    layers: [
      { kind: "fill", poly: ellipse(130, 70, 22, 22), color: ORANGE, nails: 36, threads: 90, seed: 61 },
      {
        kind: "fill",
        poly: [
          [20, 170],
          [80, 70],
          [140, 170],
        ],
        color: WHITE,
        nails: 54,
        threads: 160,
        seed: 62,
      },
      {
        kind: "fill",
        poly: [
          [90, 170],
          [140, 95],
          [185, 170],
        ],
        color: CREAM,
        nails: 46,
        threads: 120,
        seed: 63,
      },
      {
        kind: "fill",
        poly: [
          [64, 97],
          [80, 70],
          [96, 97],
          [80, 90],
        ],
        color: "#9fc6e8",
        nails: 20,
        threads: 30,
        seed: 64,
      },
    ],
  }),

  butterfly: () => butterfly(RED, GOLD, "dark"),
  "butterfly-blue": () => butterfly(BLUE, TEAL, "walnut"),
  "butterfly-monarch": () => butterfly(ORANGE, "#2a1a12", "light"),

  deer: () => {
    const head: Pt[] = [
      [100, 168],
      [86, 142],
      [78, 112],
      [100, 96],
      [122, 112],
      [114, 142],
    ];
    const inner: [Pt, Pt][] = [
      [
        [78, 112],
        [100, 128],
      ],
      [
        [122, 112],
        [100, 128],
      ],
      [
        [100, 96],
        [100, 128],
      ],
      [
        [100, 128],
        [86, 142],
      ],
      [
        [100, 128],
        [114, 142],
      ],
      [
        [100, 128],
        [100, 168],
      ],
      [
        [86, 142],
        [100, 152],
      ],
      [
        [114, 142],
        [100, 152],
      ],
    ];
    const ear: [Pt, Pt][] = [
      [
        [80, 108],
        [54, 102],
      ],
      [
        [54, 102],
        [78, 118],
      ],
    ];
    const antler: [Pt, Pt][] = [
      [
        [90, 100],
        [80, 70],
      ],
      [
        [80, 70],
        [66, 40],
      ],
      [
        [80, 70],
        [56, 62],
      ],
      [
        [72, 54],
        [80, 32],
      ],
      [
        [66, 40],
        [50, 34],
      ],
      [
        [86, 86],
        [96, 64],
      ],
    ];
    const left = [...ear, ...antler];
    return {
      board: "dark",
      layers: [
        { kind: "fill", poly: head, color: GOLD, nails: 40, threads: 40, seed: 71 },
        { kind: "lines", segs: [...edges(head, true), ...inner, ...left, ...mirror(left)], color: GOLD, width: 0.9, nails: true },
      ],
    };
  },

  fox: () => {
    const head: Pt[] = [
      [52, 50],
      [82, 86],
      [118, 86],
      [148, 50],
      [140, 112],
      [100, 162],
      [60, 112],
    ];
    return {
      board: "dark",
      layers: [
        { kind: "fill", poly: head, color: ORANGE, nails: 66, threads: 230, seed: 81 },
        {
          kind: "fill",
          poly: [
            [60, 112],
            [100, 162],
            [86, 118],
          ],
          color: WHITE,
          nails: 26,
          threads: 40,
          seed: 82,
        },
        {
          kind: "fill",
          poly: [
            [140, 112],
            [100, 162],
            [114, 118],
          ],
          color: WHITE,
          nails: 26,
          threads: 40,
          seed: 83,
        },
        { kind: "fill", poly: ellipse(100, 156, 7, 5), color: "#1a0f0a", nails: 12, threads: 14, seed: 84 },
        {
          kind: "lines",
          segs: [
            [
              [62, 64],
              [80, 84],
            ],
            [
              [138, 64],
              [120, 84],
            ],
          ],
          color: "#1a0f0a",
          width: 1,
        },
      ],
    };
  },

  paw: () => ({
    board: "walnut",
    layers: [
      { kind: "fill", poly: ellipse(100, 128, 34, 28), color: "#2a1a12", nails: 48, threads: 150, seed: 91 },
      { kind: "fill", poly: ellipse(62, 92, 13, 17, -25), color: "#2a1a12", nails: 24, threads: 50, seed: 92 },
      { kind: "fill", poly: ellipse(86, 66, 13, 18, -8), color: "#2a1a12", nails: 24, threads: 50, seed: 93 },
      { kind: "fill", poly: ellipse(114, 66, 13, 18, 8), color: "#2a1a12", nails: 24, threads: 50, seed: 94 },
      { kind: "fill", poly: ellipse(138, 92, 13, 17, 25), color: "#2a1a12", nails: 24, threads: 50, seed: 95 },
    ],
  }),

  eiffel: () => {
    const L: Pt[] = [];
    const R: Pt[] = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const y = 30 + t * 140;
      const w = 3 + 50 * t ** 2.3;
      L.push([100 - w, y]);
      R.push([100 + w, y]);
    }
    const segs: [Pt, Pt][] = [...edges(L), ...edges(R)];
    for (let i = 0; i < 12; i++) {
      segs.push([L[i], R[i + 1]]);
      segs.push([R[i], L[i + 1]]);
    }
    segs.push([L[6], R[6]], [L[9], R[9]], [L[12], R[12]]);
    const arch: Pt[] = [];
    for (let i = 0; i <= 10; i++) {
      const t = Math.PI - (i / 10) * Math.PI;
      arch.push([100 + Math.cos(t) * 26, 170 - Math.sin(t) * 18]);
    }
    segs.push(...edges(arch), [
      [100, 30],
      [100, 14],
    ]);
    const city: [Pt, Pt][] = [];
    const bld = [
      [22, 150, 12],
      [36, 140, 10],
      [150, 145, 12],
      [164, 135, 14],
    ];
    for (const [x, y, w] of bld) city.push(...edges(rect(x, y, w, 170 - y), true));
    return {
      board: "dark",
      layers: [
        { kind: "lines", segs: city, color: GOLD, width: 0.5 },
        { kind: "lines", segs, color: WHITE, width: 0.7, nails: true },
      ],
    };
  },

  taj: () => {
    const dome: Pt[] = [
      [72, 104],
      [66, 88],
      [72, 72],
      [86, 60],
      [100, 42],
      [114, 60],
      [128, 72],
      [134, 88],
      [128, 104],
    ];
    const minaret = (x: number): [Pt, Pt][] => [
      [
        [x - 3, 172],
        [x - 3, 86],
      ],
      [
        [x + 3, 172],
        [x + 3, 86],
      ],
      [
        [x - 5, 86],
        [x + 5, 86],
      ],
      [
        [x - 4, 86],
        [x, 76],
      ],
      [
        [x + 4, 86],
        [x, 76],
      ],
      [
        [x - 4, 120],
        [x + 4, 120],
      ],
      [
        [x - 4, 150],
        [x + 4, 150],
      ],
    ];
    const archPts: Pt[] = [];
    for (let i = 0; i <= 10; i++) {
      const t = Math.PI - (i / 10) * Math.PI;
      archPts.push([100 + Math.cos(t) * 14, 140 - Math.sin(t) * 18]);
    }
    return {
      board: "dark",
      layers: [
        { kind: "fill", poly: dome, color: WHITE, nails: 44, threads: 140, seed: 101 },
        { kind: "fill", poly: rect(56, 104, 88, 68), color: CREAM, nails: 56, threads: 140, seed: 102 },
        {
          kind: "lines",
          segs: [
            ...minaret(38),
            ...minaret(162),
            ...edges(archPts),
            [
              [86, 140],
              [86, 172],
            ],
            [
              [114, 140],
              [114, 172],
            ],
            [
              [100, 42],
              [100, 30],
            ],
          ],
          color: GOLD,
          width: 0.8,
          nails: true,
        },
      ],
    };
  },

  skyline: () => {
    const blocks: [number, number, number][] = [
      [24, 110, 18],
      [44, 80, 16],
      [62, 120, 14],
      [78, 56, 18],
      [98, 96, 16],
      [116, 70, 20],
      [138, 118, 14],
      [154, 92, 20],
    ];
    return {
      board: "dark",
      layers: [
        ...blocks.map(
          ([x, y, w], i): Layer => ({
            kind: "fill",
            poly: rect(x, y, w, 168 - y),
            color: i % 2 ? GOLD : CREAM,
            nails: 30,
            threads: 50,
            seed: 110 + i,
          }),
        ),
        {
          kind: "lines",
          segs: [
            [
              [87, 56],
              [87, 36],
            ],
          ],
          color: GOLD,
          width: 0.8,
          nails: true,
        },
        { kind: "sparkle", x: 160, y: 46, r: 8, color: WHITE },
      ],
    };
  },

  mandala: () => ({
    board: "round",
    layers: [
      { kind: "chord", cx: 100, cy: 100, r: 78, n: 120, k: 2, color: RED },
      { kind: "chord", cx: 100, cy: 100, r: 78, n: 120, k: 51, color: GOLD },
    ],
  }),

  "dream-big": () => ({
    board: "dark",
    layers: [
      { kind: "text", text: "Dream", x: 100, y: 88, size: 50, font: "script", color: CREAM, weight: 700, rotate: -6 },
      { kind: "text", text: "Big", x: 112, y: 150, size: 54, font: "script", color: CREAM, weight: 700, rotate: -6 },
      { kind: "sparkle", x: 48, y: 140, r: 9, color: GOLD },
      { kind: "sparkle", x: 160, y: 128, r: 9, color: GOLD },
      { kind: "sparkle", x: 156, y: 50, r: 5, color: GOLD },
    ],
  }),

  home: () => ({
    board: "dark",
    layers: [
      { kind: "text", text: "Home", x: 100, y: 118, size: 56, font: "script", color: CREAM, weight: 700, rotate: -4 },
      { kind: "fill", poly: heart(150, 142, 0.6, 40), color: RED, nails: 18, threads: 18, seed: 3 },
      {
        kind: "lines",
        segs: [
          [
            [50, 140],
            [140, 140],
          ],
        ],
        color: GOLD,
        width: 0.8,
        nails: true,
      },
    ],
  }),

  "be-kind": () => ({
    board: "walnut",
    layers: [
      { kind: "text", text: "be", x: 100, y: 90, size: 46, font: "script", color: WHITE, weight: 700 },
      { kind: "text", text: "KIND", x: 100, y: 148, size: 46, font: "serif", color: GOLD, weight: 800, spacing: 4 },
    ],
  }),

  allah: () => ({
    board: "dark",
    layers: [
      { kind: "text", text: "الله", x: 100, y: 132, size: 88, font: "arabic", color: GOLD, weight: 700 },
      { kind: "sparkle", x: 40, y: 50, r: 6, color: CREAM },
      { kind: "sparkle", x: 160, y: 50, r: 6, color: CREAM },
    ],
  }),

  inc: () => ({
    board: "dark",
    layers: [
      { kind: "text", text: "INC", x: 100, y: 130, size: 70, font: "serif", color: CREAM, weight: 800, spacing: 2 },
      {
        kind: "lines",
        segs: [
          [
            [34, 146],
            [166, 146],
          ],
          [
            [34, 58],
            [166, 58],
          ],
        ],
        color: GOLD,
        width: 0.8,
        nails: true,
      },
    ],
  }),

  "letter-a": () => ({
    board: "walnut",
    layers: [
      { kind: "text", text: "A", x: 100, y: 150, size: 130, font: "serif", color: WHITE, weight: 800 },
      { kind: "fill", poly: heart(148, 58, 0.7, 40), color: RED, nails: 18, threads: 18, seed: 8 },
    ],
  }),

  couple: () => ({
    board: "dark",
    layers: [
      { kind: "fill", poly: heart(100, 98, 3.9), color: RED, nails: 60, threads: 160, seed: 13 },
      { kind: "text", text: "S & R", x: 100, y: 108, size: 34, font: "script", color: WHITE, weight: 700 },
    ],
  }),

  mom: () => ({
    board: "walnut",
    layers: [
      { kind: "text", text: "Mom", x: 100, y: 122, size: 62, font: "script", color: WHITE, weight: 700, rotate: -6 },
      { kind: "fill", poly: heart(150, 66, 1.1, 50), color: RED, nails: 26, threads: 40, seed: 14 },
    ],
  }),

  family: () => ({
    board: "dark",
    layers: [
      { kind: "fill", poly: heart(100, 74, 2.2), color: RED, nails: 44, threads: 120, seed: 15 },
      { kind: "text", text: "Family", x: 100, y: 160, size: 44, font: "script", color: CREAM, weight: 700, rotate: -4 },
    ],
  }),
};

function butterfly(main: string, accent: string, board: BoardKind): DesignSpec {
  return {
    board,
    layers: [
      { kind: "fill", poly: ellipse(68, 74, 42, 27, 40), color: main, nails: 60, threads: 200, seed: 21 },
      { kind: "fill", poly: ellipse(132, 74, 42, 27, -40), color: main, nails: 60, threads: 200, seed: 22 },
      { kind: "fill", poly: ellipse(78, 128, 30, 18, -40), color: main, nails: 44, threads: 120, seed: 23 },
      { kind: "fill", poly: ellipse(122, 128, 30, 18, 40), color: main, nails: 44, threads: 120, seed: 24 },
      { kind: "fill", poly: ellipse(56, 62, 15, 9, 40), color: accent, nails: 24, threads: 36, seed: 25 },
      { kind: "fill", poly: ellipse(144, 62, 15, 9, -40), color: accent, nails: 24, threads: 36, seed: 26 },
      { kind: "fill", poly: ellipse(68, 136, 10, 6, -40), color: accent, nails: 16, threads: 16, seed: 27 },
      { kind: "fill", poly: ellipse(132, 136, 10, 6, 40), color: accent, nails: 16, threads: 16, seed: 28 },
      {
        kind: "lines",
        segs: [
          [
            [100, 66],
            [100, 150],
          ],
          [
            [98, 66],
            [98, 150],
          ],
          [
            [102, 66],
            [102, 150],
          ],
          [
            [100, 68],
            [86, 40],
          ],
          [
            [100, 68],
            [114, 40],
          ],
        ],
        color: accent === "#2a1a12" ? "#2a1a12" : GOLD,
        width: 0.9,
        nails: true,
      },
    ],
  };
}

export const DESIGN_KEYS = Object.keys(DESIGNS);

/* -------------------------------- compiling ------------------------------- */

function compileFill(l: FillLayer): CompiledLayer[] {
  const n = l.nails ?? 56;
  const nails = resample(l.poly, n);
  const rand = rng(l.seed ?? 1);
  const want = l.threads ?? 160;
  const lines: number[][] = [];
  let attempts = 0;
  while (lines.length < want && attempts < want * 30) {
    attempts++;
    const a = Math.floor(rand() * n);
    const b = Math.floor(rand() * n);
    const gap = Math.min(Math.abs(a - b), n - Math.abs(a - b));
    if (gap < Math.max(2, n * 0.1)) continue;
    const A = nails[a];
    const B = nails[b];
    let ok = true;
    for (const t of [0.12, 0.28, 0.44, 0.6, 0.76, 0.88]) {
      if (!inside([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], l.poly)) {
        ok = false;
        break;
      }
    }
    if (ok) lines.push([A[0], A[1], B[0], B[1]]);
  }
  const out: CompiledLayer[] = [
    { type: "threads", lines, d: linesPath(lines), color: l.color, width: l.width ?? 0.4, opacity: 0.9 },
  ];
  if (l.outline !== false) {
    const ring = nails.map((p, i) => {
      const q = nails[(i + 1) % n];
      return [p[0], p[1], q[0], q[1]];
    });
    out.push({ type: "threads", lines: ring, d: closedPath(nails), color: l.color, width: 0.8, opacity: 1 });
    out.push({ type: "nails", d: nailPath(nails), count: n });
  }
  return out;
}

function compileLayer(l: Layer): CompiledLayer[] {
  switch (l.kind) {
    case "fill":
      return compileFill(l);
    case "fan": {
      const nails = resample(l.poly, l.nails ?? 48);
      const lines = nails.map(([x, y]) => [l.hub[0], l.hub[1], x, y]);
      return [
        { type: "threads", lines, d: linesPath(lines), color: l.color, width: 0.45, opacity: 0.9 },
        { type: "nails", d: nailPath([...nails, l.hub]), count: nails.length + 1 },
      ];
    }
    case "lines": {
      const lines: number[][] = [];
      for (const [a, b] of l.segs) {
        lines.push([a[0], a[1], b[0], b[1]]);
        lines.push([a[0] + 0.5, a[1] + 0.4, b[0] - 0.4, b[1] + 0.5]);
      }
      const out: CompiledLayer[] = [
        { type: "threads", lines, d: linesPath(lines), color: l.color, width: l.width ?? 0.6, opacity: 0.95 },
      ];
      if (l.nails) {
        const pts = new Map<string, Pt>();
        for (const [a, b] of l.segs) {
          pts.set(`${r1(a[0])},${r1(a[1])}`, a);
          pts.set(`${r1(b[0])},${r1(b[1])}`, b);
        }
        out.push({ type: "nails", d: nailPath([...pts.values()]), count: pts.size });
      }
      return out;
    }
    case "chord": {
      const nails: Pt[] = [];
      for (let i = 0; i < l.n; i++) {
        const t = (i / l.n) * Math.PI * 2 - Math.PI / 2;
        nails.push([l.cx + Math.cos(t) * l.r, l.cy + Math.sin(t) * l.r]);
      }
      const lines = nails.map((p, i) => {
        const q = nails[(i * l.k) % l.n];
        return [p[0], p[1], q[0], q[1]];
      });
      return [
        { type: "threads", lines, d: linesPath(lines), color: l.color, width: 0.4, opacity: 0.85 },
        { type: "nails", d: nailPath(nails, 0.8), count: l.n },
      ];
    }
    case "text":
      return [{ type: "text", layer: l }];
    case "sparkle": {
      const pts = star(l.x, l.y, l.r, l.r * 0.38, 4, 0);
      return [
        { type: "poly", d: closedPath(pts), fill: l.color },
        ...compileFill({ kind: "fill", poly: pts, color: l.color, nails: 16, threads: 10, seed: Math.round(l.x * l.y) }),
      ];
    }
  }
}

const cache = new Map<string, CompiledDesign>();

export function getDesign(key: string): CompiledDesign {
  const hit = cache.get(key);
  if (hit) return hit;
  const spec = (DESIGNS[key] ?? DESIGNS.heart)();
  const compiled: CompiledDesign = { board: spec.board, layers: spec.layers.flatMap(compileLayer) };
  cache.set(key, compiled);
  return compiled;
}

/** Wood-grain strokes for a board, seeded so every board looks hand-picked but stable. */
export function woodGrain(seed: number, round: boolean) {
  const rand = rng(seed);
  const paths: string[] = [];
  for (let i = 0; i < 22; i++) {
    const y = 10 + i * 8.5 + rand() * 4;
    const amp = 1 + rand() * 2.5;
    const ph = rand() * 200;
    let d = `M0 ${r1(y)}`;
    for (let x = 10; x <= 200; x += 10) d += `L${x} ${r1(y + Math.sin((x + ph) / 22) * amp)}`;
    paths.push(d);
  }
  return { paths, round };
}
