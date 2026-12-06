"use client";

import { motion } from "motion/react";

const cards = [
  {
    title: "Source",
    description:
      "Verified Canadian suppliers, consistent varieties, and shipment quality checks.",
  },
  {
    title: "Prepare",
    description:
      "Careful packaging, documentation, export clearance, and freight planning.",
  },
  {
    title: "Deliver",
    description:
      "Reliable coordination from port departure to final arrival across Nepal.",
  },
];

const PANEL = "#eef7fd"; // card bg, also used as the "hide lines behind" fill
const K = 0.573; // isometric ratio (half-height / half-width)
const line = (a: number) => `rgba(23,79,122,${a})`; // navy hairline at opacity a
const ACCENT = "#dc7c5c";

/* ---------- shared isometric helpers (module level) ---------- */

type CubeProps = { x: number; y: number; s: number; h: number; stroke: string };

// Outline-only iso box. (x, y) = centre of the top diamond.
function Cube({ x, y, s, h, stroke }: CubeProps) {
  const k = s * K;
  return (
    <path
      d={`M${x - s} ${y} L${x} ${y - k} L${x + s} ${y} L${x} ${y + k} Z
          M${x - s} ${y} v${h} L${x} ${y + k + h} L${x + s} ${y + h} v${-h}
          M${x} ${y + k} v${h}`}
      fill={PANEL}
      stroke={stroke}
      strokeWidth="1"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  );
}

// 3x3 dot grid laid on a top face, like the chips in the reference
function TopDots({ x, y }: { x: number; y: number }) {
  const dots = [];
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      dots.push(
        <circle
          key={`${i}${j}`}
          cx={x + (i - j) * 4}
          cy={y + (i + j) * 2.3}
          r="0.9"
          fill={ACCENT}
        />,
      );
    }
  }
  return <g>{dots}</g>;
}

/* ---------- Fig 0.1  Source: lifted plate over a stack ---------- */

const CX = 180;
const W = 96;
const H = W * K;

function Slab({ y, t = 8, stroke }: { y: number; t?: number; stroke: string }) {
  return (
    <path
      d={`M${CX - W} ${y} L${CX} ${y - H} L${CX + W} ${y} L${CX} ${y + H} Z
          M${CX - W} ${y} v${t} L${CX} ${y + H + t} L${CX + W} ${y + t} v${-t}
          M${CX} ${y + H} v${t}`}
      fill={PANEL}
      stroke={stroke}
      strokeWidth="1"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  );
}

function SourceIllustration() {
  return (
    <svg viewBox="0 0 360 220" aria-hidden="true" className="h-full w-full">
      <Slab y={150} stroke={line(0.14)} />
      <Slab y={136} stroke={line(0.2)} />
      <Slab y={122} stroke={line(0.28)} />
      <Slab y={108} stroke={line(0.38)} />

      <g
        stroke={ACCENT}
        strokeOpacity=".55"
        strokeWidth="1"
        strokeDasharray="2 3"
        vectorEffect="non-scaling-stroke"
      >
        <line x1={CX - W} y1="78" x2={CX - W} y2="108" />
        <line x1={CX + W} y1="78" x2={CX + W} y2="108" />
        <line x1={CX} y1="121" x2={CX} y2="163" />
      </g>

      <Slab y={66} t={12} stroke={line(0.85)} />

      <g
        transform={`translate(${CX} 66) scale(1 ${K}) rotate(45)`}
        fill="none"
        stroke={ACCENT}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      >
        <rect x="-30" y="-30" width="60" height="60" rx="8" />
        <circle r="14" />
      </g>
    </svg>
  );
}

/* ---------- Fig 0.2  Prepare: cluster of boxes ---------- */

function PrepareIllustration() {
  const s = 44;
  const k = s * K;
  const h = 46;
  const back = { x: 180, y: 58 };
  const left = { x: back.x - s, y: back.y + k + 8 }; // a little taller offset
  const right = { x: back.x + s, y: back.y + k };
  const front = { x: back.x, y: back.y + k * 2 + 8 };

  return (
    <svg viewBox="0 0 360 220" aria-hidden="true" className="h-full w-full">
      {/* ground diamond */}
      <path
        d={`M${CX - 130} 178 L${CX} ${178 - 130 * K} L${CX + 130} 178 L${CX} ${178 + 130 * K} Z`}
        fill="none"
        stroke={line(0.12)}
        strokeDasharray="2 4"
        vectorEffect="non-scaling-stroke"
      />
      <Cube {...back} s={s} h={h} stroke={line(0.35)} />
      <Cube {...left} s={s} h={h} stroke={line(0.55)} />
      <Cube {...right} s={s} h={h} stroke={line(0.45)} />
      <Cube {...front} s={s} h={h} stroke={line(0.85)} />
      <TopDots x={back.x} y={back.y} />
      <TopDots x={left.x} y={left.y} />
      <TopDots x={front.x} y={front.y} />
    </svg>
  );
}

/* ---------- Fig 0.3  Deliver: stepped vertical plates ---------- */

function DeliverIllustration() {
  const L = 90;
  const plates = Array.from({ length: 9 }, (_, i) => ({
    bx: 210 - i * 13,
    by: 150 + i * 6,
    h: 90 - i * 8,
    a: 0.75 - i * 0.07,
  }));

  return (
    <svg viewBox="0 0 360 220" aria-hidden="true" className="h-full w-full">
      {plates.map(({ bx, by, h, a }, i) => (
        <path
          key={i}
          d={`M${bx} ${by} L${bx + L} ${by - L * K} L${bx + L} ${by - L * K - h} L${bx} ${by - h} Z`}
          fill={PANEL}
          stroke={line(a)}
          strokeWidth="1"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {/* accent edge on the lead plate */}
      <line
        x1="210"
        y1="60"
        x2="300"
        y2={60 - L * K}
        stroke={ACCENT}
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* ---------- card ---------- */

type FigCardProps = {
  fig: string;
  title: string;
  description: string;
  delay?: number;
  children: React.ReactNode;
};

function FigCard({
  fig,
  title,
  description,
  delay = 0,
  children,
}: FigCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[460px] flex-col p-8 md:border-l md:border-[#174f7a]/10 first:md:border-l-0"
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#dc7c5c]">
        {fig}
      </span>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="mx-auto my-6 h-[220px] w-[330px] max-w-full flex-1"
      >
        {children}
      </motion.div>

      <div>
        <h3 className="text-base font-medium text-[#153652]">{title}</h3>
        <p className="mt-2 max-w-sm text-base leading-7 text-[#6d8394]">
          {description}
        </p>
      </div>
    </motion.article>
  );
}

export function Process() {
  return (
    <section
      id="process"
      className="relative isolate overflow-hidden bg-[linear-gradient(175deg,#62aaf5_0%,#8cbfe8_55%,#bde1f7_100%)] px-5 py-20 text-sky-950 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mb-10"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#dc7c5c]">
            Simple from source to shelf
          </p>
          <h2 className="mt-4 max-w-2xl text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl">
            One clear trade process.
          </h2>
        </motion.div>

        <div className="relative z-10 grid overflow-hidden rounded-2xl border border-white/60 bg-[#eef7fd] shadow-[0_24px_60px_-36px_rgba(23,79,122,.6)] md:grid-cols-3">
          <FigCard
            fig="Fig 0.1"
            title={cards[0].title}
            description={cards[0].description}
          >
            <SourceIllustration />
          </FigCard>
          <FigCard
            fig="Fig 0.2"
            title={cards[1].title}
            description={cards[1].description}
            delay={0.08}
          >
            <PrepareIllustration />
          </FigCard>
          <FigCard
            fig="Fig 0.3"
            title={cards[2].title}
            description={cards[2].description}
            delay={0.16}
          >
            <DeliverIllustration />
          </FigCard>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_10%,rgba(255,255,255,.78),transparent_18%),radial-gradient(ellipse_at_20%_100%,rgba(255,255,255,.42),transparent_42%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(23,79,122,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(23,79,122,.18)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
      />
    </section>
  );
}
