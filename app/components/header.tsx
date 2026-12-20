import Link from "next/link";

export function Header() {
  return (
<<<<<<< Updated upstream
    <header className="absolute inset-x-0 top-0 z-30">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl justify-between items-center gap-8 px-5 py-5 sm:px-8 sm:py-6"
      >
        <Link
          href="#top"
          className="flex items-center gap-2 text-[17px] font-bold tracking-[-0.03em] text-sky-950"
          aria-label="Himalayan Trade Co. home"
=======
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto w-full max-w-screen-2xl px-3 sm:px-5 md:px-8 lg:px-10 xl:px-12">
        <div className="w-full border-b border-gray-200 py-3 sm:py-4 md:py-5 text-center">
          <Link
            href="/"
            className="block text-lg font-bold tracking-tight text-gray-900 transition-opacity hover:opacity-80 sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl"
          >
            Nepalcan Global Ventures Inc.
          </Link>

          <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.15em] text-gray-500 sm:text-[10px] md:text-xs lg:text-sm lg:tracking-[0.2em]">
            Cross-Border Trade & Partnerships
          </p>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="flex w-full flex-wrap items-center justify-center py-2 sm:gap-2 md:flex-nowrap md:justify-between md:py-3 lg:gap-3"
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
                href={href}
                className="rounded-full px-3 py-2 text-sm font-medium text-sky-950/75 transition hover:bg-white/25 hover:text-sky-950"
=======
                key={nav.href}
                href={nav.href}
                aria-current={isActive ? "page" : undefined}
                className={`
                flex min-w-0 items-center justify-center
                whitespace-nowrap rounded-lg px-2 py-2
                text-sm font-semibold transition-all duration-200
                sm:px-3 sm:py-2.5 sm:text-sm
                md:px-3 md:text-sm
                lg:px-4 lg:py-3 lg:text-base
                xl:text-lg
                ${
                  isActive
                    ? "bg-gray-900 text-white shadow-sm"
                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-950"
                }
              `}
>>>>>>> Stashed changes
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
