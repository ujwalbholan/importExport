import Link from "next/link";
import { ArrowUpRight, Globe, Mail, MessageSquare, Share2 } from "lucide-react";

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Services", href: "/services" },
  { name: "Associations", href: "/associations" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  {
    name: "Global Network",
    href: "https://example.com",
    icon: Globe,
  },
  {
    name: "Community Updates",
    href: "https://example.com/updates",
    icon: Share2,
  },
  {
    name: "Direct Inquiry",
    href: "https://example.com/channels",
    icon: MessageSquare,
  },
  {
    name: "Email Us",
    href: "mailto:hello@example.com",
    icon: Mail,
  },
];

const legalLinks = [
  { name: "Privacy Policy", href: "#top" },
  { name: "Terms of Service", href: "#top" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-white/70 px-5 py-12 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <p className="text-lg font-semibold tracking-tight text-gray-950">
              Nepalcan Global Ventures Inc.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Connecting Nepal and Canada through reliable sourcing, commercial
              services, and long-term cross-border partnerships.
            </p>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-gray-700 transition-colors hover:text-[var(--forest)]"
                  >
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              Connect
            </h2>
            <div className="flex flex-col gap-2.5 text-sm">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                const isExternal = item.href.startsWith("http");

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-2.5 text-gray-700 transition-colors hover:text-[var(--forest)]"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-white text-gray-700 transition-colors group-hover:border-[var(--forest)] group-hover:text-[var(--forest)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1">
                      {item.name}
                      {isExternal && (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        <div className="px-4 py-6 sm:px-8 sm:py-8">
          <div className="shimmer-logo text-center text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Nepalcan Global Ventures Inc.
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-[var(--line)] pt-6 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nepalcan Global Ventures Inc. All rights reserved.</p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="transition-colors hover:text-[var(--forest)]"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
