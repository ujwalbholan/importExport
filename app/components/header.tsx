"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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

  return (
    <header className="w-full border-b backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 pt-4 pb-2 flex flex-col items-center gap-3">
        <div className="w-full text-center pb-3 border-b border-gray-200">
          <Link
            href="/"
            className="text-3xl sm:text-5xl font-semibold tracking-tight text-gray-900 hover:opacity-90 transition-opacity"
          >
            Nepalcan Global Ventures Inc.
          </Link>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gray-500">
            Cross-Border Trade & Partnerships
          </p>
        </div>
        <nav
          aria-label="Primary Navigation"
          className="w-full flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 sm:gap-2"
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
                className={`flex-1 min-w-12.5 text-center text-base sm:text-xl font-medium py-2.5 px-3 rounded-lg transition-all duration-200 ${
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
