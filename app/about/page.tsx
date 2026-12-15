import Link from "next/link";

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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        <section className="max-w-3xl space-y-4">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-gray-950">
            Connecting Nepal and Canada through thoughtful global ventures.
          </h1>
          <p className="text-lg leading-relaxed text-gray-600">
            Nepalcan Global Ventures Inc. focuses on building practical
            commercial bridges, sourcing dependable products and services, and
            fostering lasting partnerships across borders.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <div
              key={item.value}
              className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6 space-y-2"
            >
              <div className="text-xl font-semibold tracking-tight text-gray-950">
                {item.value}
              </div>
              <p className="text-sm leading-relaxed text-gray-600">
                {item.label}
              </p>
            </div>
          ))}
        </section>

        <section className="border-t border-gray-200 pt-12 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-950">
              How We Approach Partnerships
            </h2>
            <p className="text-base text-gray-600">
              Cross-border work succeeds when expectations, quality standards,
              and communication stay aligned from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => (
              <div key={pillar.title} className="space-y-2">
                <span className="inline-block text-xs font-semibold text-gray-400">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-semibold text-gray-900">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-gray-950 text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight">
              Looking to collaborate or explore what we offer?
            </h2>
            <p className="text-sm text-gray-300">
              Explore our products and services, or reach out directly to start
              a conversation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/product"
              className="rounded-lg bg-white text-gray-950 px-5 py-2.5 text-sm font-medium hover:bg-gray-100 transition-colors"
            >
              View Products
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
