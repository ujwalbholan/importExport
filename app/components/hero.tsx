import Link from "next/link";
import { CloudShader } from "@/components/ui/cloud-shader";

export function Hero() {
  return (
    <div className="p-2 sm:p-3">
      <section
        id="top"
        className="relative isolate flex min-h-[min(46rem,92dvh)] flex-col overflow-hidden rounded-[20px] text-sky-950 sm:rounded-[24px]"
      >
        <CloudShader
          className="absolute inset-0"
          speed={0.7}
          count={5}
          cloudColor="#f5f8fb"
          skyTopColor="#62aaf5"
          skyBottomColor="#bde1f7"
        />

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(30,111,190,.18)_0%,transparent_35%,rgba(255,255,255,.08)_100%)]" />

        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-8 sm:pb-20">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-950 backdrop-blur-md">
            Canada <span className="text-sky-700/60">→</span> Nepal
          </div>

          <h1 className="max-w-3xl text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-white text-balance drop-shadow-[0_2px_18px_rgba(30,99,170,.28)]">
            Canadian staples,
            <span className="block font-[family-name:var(--font-patrick)] text-sky-950">
              Nepalese tables.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-sky-950/75 sm:text-base">
            We source trusted Canadian lentils and pulses, handle export
            logistics, and deliver quality food across the supply chain.
          </p>

          <div className="mt-9 grid w-full max-w-[32rem] grid-cols-2 rounded-full border border-white/40 bg-sky-950/10 p-1 shadow-sm backdrop-blur-md">
            <Link
              href="#products"
              className="flex h-11 items-center justify-center rounded-full bg-white text-sm font-bold text-sky-700 shadow-sm transition hover:bg-sky-50"
            >
              Explore products
            </Link>
            <Link
              href="#contact"
              className="flex h-11 items-center justify-center rounded-full text-sm font-bold text-sky-950 transition hover:bg-white/20"
            >
              Request a quote
            </Link>
          </div>

          <Link
            href="#process"
            className="mt-5 flex items-center gap-2 rounded-md text-sm font-medium text-sky-950/75 transition hover:text-sky-950"
          >
            <span aria-hidden="true">↓</span>
            See how trade works
          </Link>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/30" />
      </section>
    </div>
  );
}
