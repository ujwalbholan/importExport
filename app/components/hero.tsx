import Link from "next/link";
import { ArrowIcon } from "./icons";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[740px] overflow-hidden bg-[var(--forest)] pt-28 text-white lg:min-h-[790px]"
    >
      <div className="hero-grid absolute inset-0 opacity-30" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,52,43,.98)_0%,rgba(8,52,43,.88)_48%,rgba(8,52,43,.12)_100%)]" />

      <svg
        aria-hidden="true"
        viewBox="0 0 800 520"
        className="absolute -bottom-24 right-[-8%] w-[54%] min-w-[680px] opacity-90"
      >
        <defs>
          <linearGradient id="mountain" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dbe9d7" />
            <stop offset="1" stopColor="#80a08e" />
          </linearGradient>
        </defs>
        <path
          d="M0 520 175 324l74 76 158-248 99 132 72-84 222 320H0Z"
          fill="#184a3e"
        />
        <path
          d="m407 152 99 132-73-28-26 38-49-9-95-69 144-64Z"
          fill="url(#mountain)"
        />
        <path d="m578 200 222 320H550l28-320Z" fill="#2f6656" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:px-10">
        <div className="max-w-3xl py-20 lg:py-32">
          <div className="mb-7 inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/8 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--lime)]">
            <span className="size-2 rounded-full bg-[var(--lime)]" /> Canada{" "}
            <span className="text-white/35">→</span> Nepal
          </div>
          <h1 className="max-w-[760px] text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-[82px]">
            Honest food,
            <span className="block font-[family-name:var(--font-patrick)] text-[var(--lime)]">
              shared across borders.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/68 sm:text-lg">
            We connect Canadian lentils and pulses with kitchens across
            Nepal—handled with care, traded transparently, and delivered
            reliably.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#products"
              className="inline-flex items-center gap-3 rounded-md bg-[var(--lime)] px-6 py-3.5 text-sm font-bold text-[var(--forest)] transition hover:-translate-y-0.5"
            >
              Explore our products <ArrowIcon />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-3 rounded-md border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Talk to our team
            </Link>
          </div>

          <div className="mt-14 grid max-w-xl grid-cols-3 gap-3 border-t border-white/12 pt-7">
            <div>
              <strong className="text-2xl text-[var(--lime)]">Direct</strong>
              <span className="mt-1 block text-xs text-white/55">Sourcing</span>
            </div>
            <div>
              <strong className="text-2xl text-[var(--lime)]">Quality</strong>
              <span className="mt-1 block text-xs text-white/55">Checked</span>
            </div>
            <div>
              <strong className="text-2xl text-[var(--lime)]">
                End-to-end
              </strong>
              <span className="mt-1 block text-xs text-white/55">
                Logistics
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 hidden w-[36%] border-l border-t border-white/10 bg-white/[0.055] p-6 backdrop-blur-sm lg:block">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--lime)]">
              Route
            </p>
            <p className="mt-2 text-lg font-bold">
              Canada <span className="text-white/40">→</span> Nepal
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold">2</p>
            <p className="text-xs text-white/50">core categories</p>
          </div>
        </div>
      </div>
    </section>
  );
}
