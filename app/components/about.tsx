import { CheckIcon } from "./icons";

const benefits = [
  "Clear updates at every stage",
  "Flexible quantities for wholesalers and retailers",
  "Documentation and shipment support",
];

export function About() {
  return (
    <section id="about" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <div className="about-background relative min-h-[480px] overflow-hidden rounded-md">
          <div className="map-grid absolute inset-0 opacity-50" />
          <div className="absolute left-[10%] top-[16%] size-16 rounded-full border border-[var(--forest)]/20 bg-white/70" />
          <div className="absolute bottom-[15%] right-[12%] size-24 rounded-full border border-[var(--forest)]/20 bg-[var(--lime)]/70" />
          <svg
            aria-hidden="true"
            viewBox="0 0 700 500"
            className="absolute inset-0 h-full w-full"
          >
            <path
              d="M-20 390C130 300 190 170 330 220c120 43 140 164 390 20"
              fill="none"
              stroke="#9b6546"
              strokeWidth="3"
              strokeDasharray="8 10"
            />
            <circle cx="102" cy="318" r="12" fill="#0e473a" />
            <circle cx="604" cy="250" r="12" fill="#0e473a" />
            <path d="m574 250 30-78 30 78h-60Z" fill="#0e473a" />
            <path d="m604 172 21 40h-42l21-40Z" fill="#b8ca73" />
          </svg>
          <div className="absolute bottom-6 left-6 rounded-md bg-white px-5 py-4 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
              Trading route
            </span>
            <p className="mt-1 text-xl font-bold">
              Canada <span className="text-[var(--terracotta)]">→</span> Nepal
            </p>
          </div>
        </div>

        <div className="lg:pl-12">
          <p className="eyebrow">Built on trust</p>
          <h2 className="mt-4 text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl">
            Trade that connects places and people.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)]">
            Himalayan Trade Co. exists to make cross-border food trade feel more
            personal. We combine careful sourcing, transparent communication,
            and practical logistics for buyers across Nepal.
          </p>
          <ul className="mt-8 space-y-4">
            {benefits.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm font-bold"
              >
                <span className="grid size-7 place-items-center rounded-md bg-[var(--lime)] text-[var(--forest)]">
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
