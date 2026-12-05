import Link from "next/link";

export function Footer() {
  return (
    <footer className="px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-[var(--line)] pt-7 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Himalayan Trade Co.</p>
        <div className="flex gap-6">
          <Link href="#top" className="hover:text-[var(--forest)]">
            Privacy
          </Link>
          <Link href="#top" className="hover:text-[var(--forest)]">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
