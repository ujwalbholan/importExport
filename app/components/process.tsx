"use client";

import { motion } from "motion/react";

const cards = [
  {
    number: "01",
    title: "Source",
    description:
      "Verified Canadian suppliers, consistent varieties, and shipment quality checks.",
  },
  {
    number: "02",
    title: "Prepare",
    description:
      "Careful packaging, documentation, export clearance, and freight planning.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "Reliable coordination from port departure to final arrival across Nepal.",
  },
];

function SourceIllustration() {
  return (
    <svg viewBox="0 0 360 220" aria-hidden="true" className="h-full w-full">
      <ellipse
        cx="180"
        cy="178"
        rx="126"
        ry="28"
        fill="#0b4f86"
        opacity=".14"
      />
      <path
        d="m64 151 116-67 116 67-116 67Z"
        fill="#e5f3fb"
        stroke="#8ebde0"
        strokeWidth="2"
      />
      <path d="m64 151 116 67v-38L64 113Z" fill="#91c5e8" />
      <path d="m296 151-116 67v-38l116-67Z" fill="#70acd7" />
      <path d="m180 84 116 67-116 67Z" fill="#c8e4f4" opacity=".5" />
      <g transform="translate(116 80)">
        <path
          d="m0 54 48-28 48 28v48l-48 28-48-28Z"
          fill="#fff"
          stroke="#62aaf5"
          strokeWidth="2"
        />
        <path d="m48 26 48 28-48 28-48-28Z" fill="#f4b76a" />
        <path d="m48 82 48-28v48l-48 28Z" fill="#dc7c5c" />
        <path d="m0 54 48 28v48L0 102Z" fill="#e8a05f" />
        <circle cx="48" cy="58" r="10" fill="#174f7a" />
      </g>
      <g fill="#174f7a">
        <circle cx="87" cy="137" r="5" />
        <circle cx="103" cy="128" r="5" />
        <circle cx="119" cy="119" r="5" />
      </g>
    </svg>
  );
}

function PrepareIllustration() {
  return (
    <svg viewBox="0 0 360 220" aria-hidden="true" className="h-full w-full">
      <ellipse
        cx="180"
        cy="179"
        rx="126"
        ry="27"
        fill="#0b4f86"
        opacity=".14"
      />
      <path
        d="m58 151 122-70 122 70-122 70Z"
        fill="#d8edf8"
        stroke="#8ebde0"
        strokeWidth="2"
      />
      <path d="m58 151 122 70v-38L58 113Z" fill="#91c5e8" />
      <path d="m302 151-122 70v-38l122-70Z" fill="#70acd7" />
      <g transform="translate(92 64)">
        <path
          d="m0 78 62-36 62 36v66l-62 36-62-36Z"
          fill="#fff"
          stroke="#62aaf5"
          strokeWidth="2"
        />
        <path d="m62 42 62 36-62 36-62-36Z" fill="#f8fcff" />
        <path d="m62 114 62-36v66l-62 36Z" fill="#e7f3fa" />
        <path d="m0 78 62 36v66L0 144Z" fill="#c4dfef" />
        <path d="m62 42 62 36-62 36Z" fill="#f2b66d" />
        <path
          d="m62 42 62 36-62 36Z"
          fill="none"
          stroke="#dc7c5c"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        <circle cx="62" cy="78" r="13" fill="#174f7a" />
        <path d="m62 68 5 10-5 10-5-10Z" fill="#fff" />
      </g>
      <g fill="#fff" stroke="#62aaf5" strokeWidth="2">
        <path d="m249 121 30-17 30 17-30 17Z" />
        <path d="m249 121 30 17v42l-30-17Z" fill="#c4dfef" />
        <path d="m309 121-30 17v42l30-17Z" fill="#91c5e8" />
      </g>
    </svg>
  );
}

function DeliverIllustration() {
  return (
    <svg viewBox="0 0 360 220" aria-hidden="true" className="h-full w-full">
      <ellipse
        cx="180"
        cy="180"
        rx="130"
        ry="28"
        fill="#0b4f86"
        opacity=".14"
      />
      <path
        d="m46 151 134-77 134 77-134 77Z"
        fill="#d8edf8"
        stroke="#8ebde0"
        strokeWidth="2"
      />
      <path d="m46 151 134 77v-38L46 113Z" fill="#91c5e8" />
      <path d="m314 151-134 77v-38l134-77Z" fill="#70acd7" />
      <g transform="translate(74 74)">
        <path
          d="m0 76 72-42 72 42v72l-72 42-72-42Z"
          fill="#fff"
          stroke="#62aaf5"
          strokeWidth="2"
        />
        <path d="m72 34 72 42-72 42-72-42Z" fill="#f5b96f" />
        <path d="m72 118 72-42v72l-72 42Z" fill="#dc7c5c" />
        <path d="m0 76 72 42v72L0 148Z" fill="#e8a05f" />
        <path d="m72 34 72 42-72 42Z" fill="#f8fcff" opacity=".65" />
      </g>
      <g>
        <path
          d="m229 132 42-24 42 24-42 24Z"
          fill="#fff"
          stroke="#62aaf5"
          strokeWidth="2"
        />
        <path
          d="m229 132 42 24v38l-42-24Z"
          fill="#c4dfef"
          stroke="#62aaf5"
          strokeWidth="2"
        />
        <path
          d="m313 132-42 24v38l42-24Z"
          fill="#91c5e8"
          stroke="#62aaf5"
          strokeWidth="2"
        />
        <circle cx="271" cy="156" r="5" fill="#174f7a" />
        <circle cx="291" cy="156" r="5" fill="#174f7a" />
      </g>
    </svg>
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
          className="relative z-10 mb-10 grid gap-5 md:grid-cols-[.75fr_1.25fr] md:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#dc7c5c]">
              Simple from source to shelf
            </p>
            <h2 className="mt-4 max-w-md text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl">
              One clear trade process.
            </h2>
          </div>
          <p className="max-w-xl justify-self-end text-sm leading-7 text-sky-100/65 md:text-base">
            Three straightforward stages keep sourcing, export preparation, and
            delivery easy to understand.
          </p>
        </motion.div>

        <div className="relative z-10 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          <motion.article
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="group relative min-h-[390px] overflow-hidden rounded-[24px] border border-sky-950/15 bg-[linear-gradient(145deg,rgba(15,58,94,.96)_0%,rgba(8,38,68,.98)_100%)] p-6 shadow-[0_24px_60px_-36px_rgba(23,79,122,.8)] md:p-8 lg:col-span-7 lg:row-span-2"
          >
            <div className="relative z-10 flex items-start justify-between">
              <div>
                <span className="font-[family-name:var(--font-patrick)] text-3xl text-[#f2b66d]">
                  01
                </span>
                <h3 className="mt-3 text-3xl text-white">Source</h3>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-sky-100/60">
                Canada
              </span>
            </div>
            <p className="relative z-10 mt-3 max-w-sm text-sm leading-6 text-sky-100/65">
              {cards[0].description}
            </p>
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.18, duration: 0.8 }}
              animate={{ y: [0, -7, 0] }}
              className="absolute -bottom-7 left-1/2 h-[270px] w-[480px] -translate-x-1/2"
            >
              <SourceIllustration />
            </motion.div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -5 }}
            className="group relative min-h-[280px] overflow-hidden rounded-[24px] border border-sky-950/15 bg-[linear-gradient(145deg,rgba(20,77,120,.96),rgba(9,45,76,.98))] p-6 text-white md:p-7 lg:col-span-5"
          >
            <div className="relative z-10 max-w-[56%]">
              <span className="font-[family-name:var(--font-patrick)] text-3xl text-[#f2b66d]">
                02
              </span>
              <h3 className="mt-2 text-2xl">Prepare</h3>
              <p className="mt-3 text-sm leading-6 text-sky-100/65">
                {cards[1].description}
              </p>
            </div>
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.22, duration: 0.75 }}
              animate={{ y: [0, -6, 0] }}
              className="absolute -bottom-12 right-[-78px] h-[230px] w-[300px]"
            >
              <PrepareIllustration />
            </motion.div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ y: -5 }}
            className="group relative min-h-[280px] overflow-hidden rounded-[24px] border border-sky-950/15 bg-[linear-gradient(145deg,rgba(30,92,136,.96),rgba(12,54,88,.98))] p-6 text-white md:p-7 lg:col-span-5"
          >
            <div className="relative z-10 max-w-[56%]">
              <span className="font-[family-name:var(--font-patrick)] text-3xl text-[#f2b66d]">
                03
              </span>
              <h3 className="mt-2 text-2xl">Deliver</h3>
              <p className="mt-3 text-sm leading-6 text-sky-100/65">
                {cards[2].description}
              </p>
            </div>
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.28, duration: 0.75 }}
              animate={{ y: [0, -6, 0] }}
              className="absolute -bottom-14 right-[-70px] h-[230px] w-[300px]"
            >
              <DeliverIllustration />
            </motion.div>
          </motion.article>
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
