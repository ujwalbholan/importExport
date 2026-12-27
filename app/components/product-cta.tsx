import Image from "next/image";
import Link from "next/link";

interface ProductCTAProps {
  title: string;
  subtitle: string;
}

export function ProductCTA({ title, subtitle }: ProductCTAProps) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-gray-200 bg-[var(--cream)] p-6 shadow-[0_22px_60px_-28px_rgba(17,24,39,0.22)] ring-1 ring-gray-100 sm:p-9 lg:p-10">
      <div className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full sm:w-[52%]">
        <Image
          src="https://images.unsplash.com/photo-1672660589379-891ab59588a8?auto=format&fit=crop&w=1200&q=85"
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, 600px"
          className="object-cover opacity-20 sm:opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--cream)] via-[var(--cream)]/90 to-[var(--cream)]/30 sm:from-[var(--cream)] sm:via-[var(--cream)]/70 sm:to-transparent" />
      </div>
      <div className="pointer-events-none absolute -right-14 -top-24 z-0 h-64 w-64 rounded-full border border-white/80 ring-8 ring-gray-900/5 sm:right-[18%] sm:top-[-7rem]" />

      <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
            Nepalcan Global Ventures
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl">
            {title}
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-gray-700">
            {subtitle}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white/85 px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
          >
            Browse products
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
