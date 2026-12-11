// Drawings for the sideways journey. One continuous terracotta line runs across five 1440-wide chapters
// (viewBox 0 0 7200 900) and traces each chapter's object as it passes: temple, bus, mountains, tote, laptop.
// The line is generated from points below, so it stays editable: change a shape here and the line follows.

type P = [number, number];

export const CH_W = 1440;
export const CHAPTERS = 5;
const BASE = 740;

const C = {
  ink: "#22201C",
  g1: "#E2D9C7",
  g2: "#CDBFA9",
  g3: "#B0A28B",
  accent: "#B0283A",
  soft: "#E3A9A4",
  pale: "#F4DAD4",
  sage: "#A9B79A",
  sageDark: "#7F9272",
  hi: "#FBF7EF",
};

// ---------- line helpers ----------
const wob = (x: number) => 1.1 * Math.sin(x * 0.045) + 0.7 * Math.sin(x * 0.13 + 1.7);

function flat(x0: number, x1: number, y = BASE): P[] {
  const out: P[] = [];
  const steps = Math.max(1, Math.round(Math.abs(x1 - x0) / 11));
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    out.push([x, y + wob(x)]);
  }
  return out;
}

function seg(...pts: P[]): P[] {
  const out: P[] = [];
  for (let k = 0; k < pts.length - 1; k++) {
    const [ax, ay] = pts[k];
    const [bx, by] = pts[k + 1];
    const len = Math.hypot(bx - ax, by - ay);
    const steps = Math.max(1, Math.round(len / 11));
    for (let i = k === 0 ? 0 : 1; i <= steps; i++) {
      const t = i / steps;
      const j = i === 0 || i === steps ? 0 : 0.6 * wob(ax + ay + i * 7);
      out.push([ax + (bx - ax) * t + j, ay + (by - ay) * t + j]);
    }
  }
  return out;
}

// angles in degrees, 0 = right, 90 = up
function arc(cx: number, cy: number, r: number, a0: number, a1: number): P[] {
  const out: P[] = [];
  const steps = Math.max(6, Math.round((Math.abs(a1 - a0) / 180) * Math.PI * r / 9));
  for (let i = 0; i <= steps; i++) {
    const a = ((a0 + ((a1 - a0) * i) / steps) * Math.PI) / 180;
    out.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]);
  }
  return out;
}

const toPath = (pts: P[], dx = 0, dy = 0) =>
  "M" + pts.map(([x, y]) => `${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`).join(" L");

// ---------- the line, chapter by chapter ----------
const linePts: P[] = [
  // 01 Janakpur: a temple skyline with three domes and a spire
  ...flat(0, 860),
  ...seg([860, BASE], [860, 600]),
  ...flat(860, 900, 600),
  ...arc(930, 600, 30, 180, 0),
  ...flat(960, 1010, 600),
  ...seg([1010, 600], [1010, 520]),
  ...arc(1080, 520, 70, 180, 90),
  ...seg([1080, 450], [1080, 392], [1080, 450]),
  ...arc(1080, 520, 70, 90, 0),
  ...seg([1150, 520], [1150, 600]),
  ...flat(1150, 1200, 600),
  ...arc(1230, 600, 30, 180, 0),
  ...flat(1260, 1300, 600),
  ...seg([1300, 600], [1300, BASE]),
  // 02 Book Bus
  ...flat(1300, 1560),
  ...seg([1560, BASE], [1560, 560]),
  ...arc(1590, 560, 30, 180, 90),
  ...flat(1590, 2010, 530),
  ...arc(2010, 560, 30, 90, 0),
  ...seg([2040, 560], [2040, BASE]),
  ...flat(2040, 2090),
  ...arc(2110, BASE - 20, 20, 270, 270 - 360).slice(1),
  // 03 Climate: mountains
  ...flat(2130, 3620),
  ...seg([3620, BASE], [3720, 580], [3780, 630], [3880, 440], [3950, 540], [4000, 500], [4140, BASE]),
  // 04 Community: a cloth tote with its handle
  ...flat(4140, 4480),
  ...seg([4480, BASE], [4505, 500]),
  ...flat(4505, 4570, 500),
  ...seg([4570, 500], [4570, 470]),
  ...arc(4655, 470, 85, 180, 0),
  ...seg([4740, 470], [4740, 500]),
  ...flat(4740, 4805, 500),
  ...seg([4805, 500], [4830, BASE]),
  // 05 Today: a laptop
  ...flat(4830, 6560),
  ...seg([6560, BASE], [6600, 722], [6600, 450]),
  ...flat(6600, 6960, 450),
  ...seg([6960, 450], [6960, 722], [7000, BASE]),
  ...flat(7000, 7200),
];

export const LINE = toPath(linePts);
const GHOST = toPath(linePts, 3, 2.5);

// ---------- small drawing helpers ----------
function Person({ x, b = BASE, s = 1, fill = C.g3 }: { x: number; b?: number; s?: number; fill?: string }) {
  const w = 22 * s, h = 84 * s;
  return (
    <>
      <path d={`M${x - w} ${b} C${x - w} ${b - h + 14 * s} ${x - 12 * s} ${b - h} ${x} ${b - h} C${x + 12 * s} ${b - h} ${x + w} ${b - h + 14 * s} ${x + w} ${b} Z`} fill={fill} />
      <circle cx={x} cy={b - h - 20 * s} r={16 * s} fill={fill} />
    </>
  );
}

function Tag({ x, y, text, rot = -4, w }: { x: number; y: number; text: string; rot?: number; w?: number }) {
  const width = w ?? text.length * 15 + 40;
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <rect x={x - width / 2} y={y - 27} width={width} height={54} fill="none" stroke={C.ink} strokeWidth={1.2} opacity={0.7} />
      <text x={x} y={y + 10} textAnchor="middle" fontSize={32} fill={C.ink}>
        {text}
      </text>
    </g>
  );
}

function Pine({ x, b = BASE, h = 170, fill = C.sage }: { x: number; b?: number; h?: number; fill?: string }) {
  const w = h * 0.36;
  return (
    <g>
      <path d={`M${x} ${b - h} L${x + w} ${b - h * 0.45} L${x + w * 0.45} ${b - h * 0.45} L${x + w * 1.2} ${b - 30} L${x - w * 1.2} ${b - 30} L${x - w * 0.45} ${b - h * 0.45} L${x - w} ${b - h * 0.45} Z`} fill={fill} opacity={0.9} />
      <rect x={x - 6} y={b - 32} width={12} height={32} fill={C.g3} />
    </g>
  );
}

const Bird = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x - 14} ${y} Q${x - 7} ${y - 8} ${x} ${y} Q${x + 7} ${y - 8} ${x + 14} ${y}`} fill="none" stroke={C.ink} strokeWidth={1.3} strokeLinecap="round" opacity={0.7} />
);

const Star = ({ x, y, d = 0 }: { x: number; y: number; d?: number }) => (
  <path className="blink" style={{ animationDelay: `${d}s` }} d={`M${x} ${y - 12} L${x + 3} ${y - 3} L${x + 12} ${y} L${x + 3} ${y + 3} L${x} ${y + 12} L${x - 3} ${y + 3} L${x - 12} ${y} L${x - 3} ${y - 3} Z`} fill={C.accent} />
);

// ---------- chapter drawings ----------
function Ch0() {
  return (
    <>
      <circle className="pulse" cx={1080} cy={470} r={235} fill={C.g1} opacity={0.85} />
      {/* houses */}
      <path d="M740 740 V660 L775 630 L810 660 V740 Z" fill={C.g2} />
      <path d="M800 740 V680 L828 656 L856 680 V740 Z" fill={C.g3} />
      <path d="M1316 740 V670 L1350 642 L1384 670 V740 Z" fill={C.g2} />
      {/* temple */}
      <rect x={860} y={600} width={440} height={140} fill={C.pale} />
      <path d="M900 600 A30 30 0 0 1 960 600 Z" fill={C.g3} />
      <path d="M1200 600 A30 30 0 0 1 1260 600 Z" fill={C.g3} />
      <path d="M1010 600 V520 A70 70 0 0 1 1150 520 V600 Z" fill={C.soft} />
      <path d="M1080 392 L1080 372 L1108 382 Z" fill={C.accent} />
      {[900, 960, 1180, 1240].map((x) => (
        <path key={x} d={`M${x} 700 V672 A12 12 0 0 1 ${x + 24} 672 V700 Z`} fill={C.g2} />
      ))}
      <path d="M1062 740 V680 A18 18 0 0 1 1098 680 V740 Z" fill={C.g3} />
      <Bird x={1250} y={330} />
      <Bird x={1290} y={360} />
      <Tag x={1240} y={460} text="Janakpur" rot={4} />
    </>
  );
}

function Ch1() {
  return (
    <>
      <circle className="pulse" cx={1800} cy={520} r={230} fill={C.g1} opacity={0.85} />
      <rect x={1560} y={530} width={480} height={190} rx={30} fill={C.soft} />
      <rect x={1560} y={648} width={480} height={14} fill={C.accent} opacity={0.75} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={1596 + i * 84} y={562} width={62} height={54} rx={4} fill={C.hi} />
      ))}
      {/* books in the windows */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={1602 + i * 84} y={588} width={10} height={28} fill={i % 2 ? C.sage : C.g3} />
          <rect x={1614 + i * 84} y={594} width={10} height={22} fill={C.accent} opacity={0.7} />
          <rect x={1626 + i * 84} y={584} width={10} height={32} fill={C.g2} />
        </g>
      ))}
      <text x={1800} y={704} textAnchor="middle" fontSize={34} fill={C.ink}>
        book bus
      </text>
      <circle cx={1650} cy={724} r={30} fill={C.ink} opacity={0.85} />
      <circle cx={1650} cy={724} r={12} fill={C.g2} />
      <circle cx={1950} cy={724} r={30} fill={C.ink} opacity={0.85} />
      <circle cx={1950} cy={724} r={12} fill={C.g2} />
      <Person x={1490} s={0.8} fill={C.g3} />
      <g className="bob">
        <rect x={1505} y={630} width={34} height={26} fill={C.accent} />
        <path d="M1522 630 V656" stroke={C.hi} strokeWidth={1.5} />
      </g>
      <Person x={2150} s={0.72} fill={C.g2} />
      <Person x={2200} s={0.62} fill={C.g3} />
      <Tag x={2000} y={430} text="1,000+ readers" rot={-3} />
    </>
  );
}

function Ch2() {
  return (
    <>
      <circle className="pulse" cx={3900} cy={470} r={235} fill={C.g1} opacity={0.85} />
      <path d="M3610 740 L3720 590 L3800 740 Z" fill={C.g2} opacity={0.8} />
      <path d="M3720 740 L3880 450 L4040 740 Z" fill={C.g3} opacity={0.7} />
      <path d="M3880 450 L3912 508 L3896 500 L3880 520 L3862 500 L3848 508 Z" fill={C.hi} />
      <path d="M3920 740 L4000 510 L4120 740 Z" fill={C.g2} opacity={0.85} />
      <Pine x={3700} h={150} />
      <Pine x={3760} h={190} fill={C.sageDark} />
      <Pine x={4060} h={170} />
      <Pine x={4120} h={130} fill={C.sageDark} />
      <Bird x={3700} y={380} />
      <Bird x={3735} y={405} />
      <Person x={4240} s={0.85} fill={C.g3} />
      <g className="bob">
        <path d="M4258 668 L4266 560" stroke={C.g3} strokeWidth={7} strokeLinecap="round" />
        <rect x={4220} y={520} width={96} height={52} fill={C.pale} stroke={C.ink} strokeWidth={1.2} />
        <text x={4268} y={556} textAnchor="middle" fontSize={30} fill={C.ink}>
          COP29
        </text>
      </g>
      <Tag x={3790} y={330} text="Baku, 2024" rot={-4} />
    </>
  );
}

function Ch3() {
  return (
    <>
      <circle className="pulse" cx={4660} cy={540} r={220} fill={C.g1} opacity={0.85} />
      <path d="M4480 740 L4505 500 L4805 500 L4830 740 Z" fill={C.sage} opacity={0.9} />
      {/* leaf on the tote */}
      <path d="M4610 650 C4630 590 4690 580 4720 590 C4710 640 4660 670 4610 650 Z" fill={C.hi} opacity={0.9} />
      <path d="M4614 648 C4650 625 4680 608 4712 594" fill="none" stroke={C.sageDark} strokeWidth={2} />
      {/* crossed-out plastic bag */}
      <g>
        <path d="M4900 740 L4890 650 L4910 650 C4910 630 4930 630 4930 650 L4950 650 C4950 630 4970 630 4970 650 L4990 650 L4980 740 Z" fill={C.g2} opacity={0.8} />
        <path d="M4880 640 L5000 744 M5000 640 L4880 744" stroke={C.accent} strokeWidth={3} strokeLinecap="round" />
      </g>
      <Person x={4390} s={0.8} fill={C.g3} />
      <g className="sway" style={{ transformOrigin: "4410px 670px" }}>
        <path d="M4410 670 L4430 590" stroke={C.g3} strokeWidth={7} strokeLinecap="round" />
      </g>
      <Tag x={4540} y={300} text="plastic free tomorrow" rot={-3} />
    </>
  );
}

function Ch4() {
  return (
    <>
      <circle className="pulse" cx={6780} cy={500} r={235} fill={C.g1} opacity={0.85} />
      <rect x={6600} y={450} width={360} height={272} fill={C.hi} />
      <rect x={6620} y={470} width={320} height={232} fill={C.g2} opacity={0.55} />
      <rect x={6560} y={722} width={440} height={18} fill={C.g3} />
      <text x={6780} y={600} textAnchor="middle" fontSize={84} fill={C.accent}>
        {"</>"}
      </text>
      {[0, 1, 2].map((i) => (
        <rect key={i} className="tick" style={{ animationDelay: `${i * 0.6}s` }} x={6650} y={630 + i * 20} width={[140, 200, 110][i]} height={8} fill={i === 1 ? C.soft : C.g3} />
      ))}
      <Person x={6520} s={0.82} fill={C.sageDark} />
      <path d="M6504 656 C6496 640 6500 620 6520 616 C6540 620 6544 640 6536 656" fill={C.ink} opacity={0.75} />
      <Person x={7080} s={0.9} fill={C.g3} />
      <path d="M7062 650 C7054 632 7058 610 7080 606 C7102 610 7106 632 7098 650" fill={C.ink} opacity={0.75} />
      <Star x={6560} y={430} />
      <Star x={6990} y={480} d={0.7} />
      <Star x={6500} y={520} d={1.4} />
      <Tag x={7070} y={340} text="girls in STEM" rot={3} />
    </>
  );
}

const DRAWINGS = [Ch0, Ch1, Ch2, Ch3, Ch4];
// The half of each chapter that holds its drawing (x from, on the 7200-wide stage).
export const ART_X = [720, 1440, 3600, 4320, 6480];

/** Desktop: all five drawings and the one continuous line. */
export function JourneyArt() {
  return (
    <svg viewBox="0 0 7200 900" aria-hidden="true" className="jsvg">
      <g className="drift" style={{ mixBlendMode: "multiply" }}>
        {DRAWINGS.map((D, i) => (
          <g key={i} className="pop" data-ch={i}>
            <D />
          </g>
        ))}
      </g>
      <path className="ld ghost" d={GHOST} fill="none" stroke={C.accent} strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" opacity={0.35} />
      <path className="ld" d={LINE} fill="none" stroke={C.accent} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Phone: one chapter's drawing, cropped, with a straight line that draws in. */
export function CardArt({ index }: { index: number }) {
  const D = DRAWINGS[index];
  const x = ART_X[index];
  return (
    <svg viewBox={`${x} 280 720 480`} aria-hidden="true" className="mart">
      <g className="cpop" style={{ mixBlendMode: "multiply" }}>
        <D />
      </g>
      <path className="mclip" d={toPath(flat(x, x + 720))} fill="none" stroke={C.accent} strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}

/** Ending: a small tree that draws itself when it comes into view. */
export const TREE_LINE = toPath([
  ...flat(0, 110, 220),
  ...seg([110, 220], [110, 150]),
  ...arc(110, 100, 50, 270, 630),
  ...seg([110, 150], [116, 220]),
  ...flat(116, 230, 220),
]);