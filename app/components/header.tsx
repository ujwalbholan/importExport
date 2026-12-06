import Link from "next/link";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl justify-between items-center gap-8 px-5 py-5 sm:px-8 sm:py-6"
      >
        <Link
          href="#top"
          className="flex items-center gap-2 text-[17px] font-bold tracking-[-0.03em] text-sky-950"
          aria-label="Himalayan Trade Co. home"
        >
          <span className="grid size-7 place-items-center rounded-full bg-white text-sky-700">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
              <path
                d="M3 18 9 7l3.2 5.1L15 8l6 10H3Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          Himalayan
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {[
            ["Products", "#products"],
            ["How it works", "#process"],
            ["About", "#about"],
          ].map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                className="rounded-full px-3 py-2 text-sm font-medium text-sky-950/75 transition hover:bg-white/25 hover:text-sky-950"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* <div className="ml-auto flex items-center gap-2">
          <Link
            href="#process"
            className="hidden h-10 items-center rounded-full bg-white/10 px-4 text-sm font-medium text-white inset-ring inset-ring-white/10 transition hover:bg-white/15 sm:inline-flex"
          >
            Our process
          </Link>
          <Link
            href="#contact"
            className="inline-flex h-10 items-center rounded-full bg-[#dc7c5c] px-4 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5"
          >
            Get a quote
          </Link>
        </div> */}
      </nav>
    </header>
  );
}
