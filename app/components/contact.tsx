import Link from "next/link";
import { ArrowIcon } from "./icons";

export function Contact() {
  return (
    <section
      id="contact"
      className="px-5 pb-5 sm:px-8 sm:pb-8 lg:px-10 lg:pb-10"
    >
      <div className="mx-auto max-w-7xl overflow-hidden rounded-md bg-[var(--lime)] px-7 py-12 text-[var(--forest)] sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-14">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">
            Start a conversation
          </p>
          <h2 className="mt-3 max-w-2xl text-4xl leading-[1.02] tracking-[-0.04em] sm:text-5xl">
            Looking for a reliable Canadian supplier?
          </h2>
        </div>
        <Link
          href="mailto:hello@himalayantrade.com"
          className="mt-8 inline-flex shrink-0 items-center gap-3 rounded-md bg-[var(--forest)] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 lg:mt-0"
        >
          Request a quote <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
