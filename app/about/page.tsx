import { PageIntro } from "../components/page-intro";
import { ProductCTA } from "../components/product-cta";

const highlights = [
  {
    value: "Nepal ↔ Canada",
    label:
      "Bilateral trade bridge connecting regional producers and North American markets",
  },
  {
    value: "Curated Sourcing",
    label:
      "Focus on quality assurance, transparent partnerships, and dependable logistics",
  },
  {
    value: "Long-Term Growth",
    label:
      "Built around sustainable commerce, institutional ties, and mutual value",
  },
];

const pillars = [
  {
    title: "Strategic Trade & Market Access",
    description:
      "We help businesses and partners navigate cross-border opportunities between Nepal and Canada with clear positioning and reliable execution.",
  },
  {
    title: "Trusted Associations & Networks",
    description:
      "We collaborate with industry stakeholders, suppliers, and regional partners to strengthen commercial trust and operational alignment.",
  },
  {
    title: "Responsible Operations",
    description:
      "Every engagement prioritizes clarity, compliance, and enduring relationships over short-term transactions.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-6xl space-y-20 px-4 py-12 sm:px-6 sm:py-16">
        <PageIntro
          title="Connecting Nepal and Canada through thoughtful global ventures."
          description="Nepalcan Global Ventures Inc. focuses on building practical commercial bridges, sourcing dependable products and services, and fostering lasting partnerships across borders."
        />

        <section className="grid grid-cols-1 gap-y-7 border-y border-gray-200 py-7 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-0">
          {highlights.map((item) => (
            <div key={item.value} className="space-y-2 sm:px-2">
              <div className="text-lg font-semibold tracking-tight text-gray-950 sm:text-xl">
                {item.value}
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-gray-600">
                {item.label}
              </p>
            </div>
          ))}
        </section>

        <section className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-4 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              How we work
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">
              Strong partnerships are built in the details.
            </h2>
            <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
              We keep expectations, quality standards, and communication clear
              from the first conversation through delivery.
            </p>
          </div>

          <div className="lg:col-span-8">
            {pillars.map((pillar, idx) => (
              <article
                key={pillar.title}
                className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-gray-200 py-5 sm:grid-cols-[3.5rem_1fr] sm:gap-6 sm:py-6"
              >
                <span className="pt-1 text-sm font-semibold tabular-nums text-gray-400">
                  0{idx + 1}
                </span>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold tracking-tight text-gray-950 sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <ProductCTA
          title="Looking to collaborate or explore what we offer?"
          subtitle="Explore our products and services, or reach out directly to start a conversation."
        />
      </div>
    </main>
  );
}
