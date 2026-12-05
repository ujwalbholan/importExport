import Link from "next/link";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <Link
          href="#top"
          className="flex items-center gap-3 text-white"
          aria-label="Himalayan Trade Co. home"
        >
          <span className="grid size-10 place-items-center rounded-md border border-white/30 bg-white/10">
            <svg aria-hidden="true" viewBox="0 0 40 40" className="size-7">
              <path
                d="M7 30 16.5 13l5.2 8.2L26 15l7 15H7Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="m16.5 13 2.8 4.4M26 15l-2.1 3.3"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </span>
          <span className="leading-none">
            <strong className="block text-lg tracking-wide">HIMALAYAN</strong>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.34em] text-white/70">
              Trade Co.
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 text-sm text-white/80 md:flex"
          aria-label="Main navigation"
        >
          <Link className="transition hover:text-white" href="#products">
            Products
          </Link>
          <Link className="transition hover:text-white" href="#process">
            How it works
          </Link>
          <Link className="transition hover:text-white" href="#about">
            About us
          </Link>
        </nav>

        <Link
          href="#contact"
          className="rounded-md bg-[var(--lime)] px-4 py-2.5 text-sm font-bold text-[var(--forest)] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#dbea78]"
        >
          Get a quote
        </Link>
      </div>
    </header>
  );
}
