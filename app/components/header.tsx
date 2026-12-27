"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Services", href: "/services" },
  { name: "Associations", href: "/associations" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex min-h-16 items-center justify-between gap-3 py-2 md:flex-col md:gap-0 md:pt-4">
          <div className="min-w-0 flex-1 text-left md:w-full md:flex-none md:border-b md:border-gray-200 md:pb-3 md:text-center">
            <Link
              href="/"
              className="block whitespace-nowrap text-[clamp(0.75rem,4vw,1.125rem)] font-semibold tracking-tight text-gray-900 transition-opacity hover:opacity-90 md:text-4xl"
            >
              Nepalcan Global Ventures Inc.
            </Link>
            <p className="mt-1 text-[0.55rem] uppercase tracking-[0.14em] text-gray-500 sm:text-xs sm:tracking-[0.2em]">
              Cross-Border Trade & Partnerships
            </p>
          </div>

          <button
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-gray-800 transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 md:hidden"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden w-full items-center justify-center gap-2 pb-2 md:flex"
        >
          {navLinks.map((nav) => {
            const isActive =
              nav.href === "/"
                ? pathname === "/"
                : pathname.startsWith(nav.href);

            return (
              <Link
                key={nav.href}
                href={nav.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-4 py-2.5 text-center text-base font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-gray-900 text-white shadow-xs"
                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-950"
                }`}
              >
                {nav.name}
              </Link>
            );
          })}
        </nav>

        <nav
          id="mobile-primary-navigation"
          aria-label="Mobile primary navigation"
          className={`${mobileMenuOpen ? "grid" : "hidden"} grid-cols-2 gap-2 border-t border-gray-200 py-3 md:hidden`}
        >
          {navLinks.map((nav) => {
            const isActive =
              nav.href === "/"
                ? pathname === "/"
                : pathname.startsWith(nav.href);

            return (
              <Link
                key={nav.href}
                href={nav.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-gray-900 text-white shadow-xs"
                    : "text-gray-700 hover:bg-gray-100 hover:text-gray-950"
                }`}
              >
                {nav.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
