import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  FileCheck2,
  Handshake,
  Layers,
  ShieldCheck,
  Truck,
} from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  deliverables: string[];
  icon: typeof Compass;
}

const sampleServices: ServiceItem[] = [
  {
    id: "cross-border-sourcing",
    title: "Cross-Border Product Sourcing",
    tag: "Nepal → Canada",
    summary:
      "Placeholder service overview for identifying regional producers, verifying sample quality, and coordinating supplier readiness.",
    deliverables: [
      "Supplier screening & shortlisting",
      "Sample inspection & spec alignment",
      "MOQ & batch pricing coordination",
    ],
    icon: Layers,
  },
  {
    id: "market-entry-advisory",
    title: "Market Entry & Trade Advisory",
    tag: "Bilateral Strategy",
    summary:
      "Sample advisory offering helping businesses evaluate demand, positioning, and commercial fit across Nepal and Canada.",
    deliverables: [
      "Category & channel scoping",
      "Partner & buyer introductions",
      "Phased rollout planning",
    ],
    icon: Compass,
  },
  {
    id: "logistics-documentation",
    title: "Export & Logistics Coordination",
    tag: "Supply Chain",
    summary:
      "Dummy service card illustrating milestone tracking from factory dispatch through freight hand-offs and customs paperwork.",
    deliverables: [
      "Shipping schedule alignment",
      "Commercial & customs checklist support",
      "Packaging & labeling verification",
    ],
    icon: Truck,
  },
  {
    id: "partner-representation",
    title: "Local Liaison & Representation",
    tag: "On-Ground Support",
    summary:
      "Placeholder offering for ongoing communication, follow-ups, and relationship management between time zones.",
    deliverables: [
      "Regular progress updates",
      "On-site coordination notes",
      "Issue resolution support",
    ],
    icon: Handshake,
  },
  {
    id: "quality-compliance-prep",
    title: "Quality & Documentation Readiness",
    tag: "Standards",
    summary:
      "Sample service highlight covering pre-shipment checks and documentation clarity before orders move.",
    deliverables: [
      "Pre-shipment spec review",
      "Lot & batch record organization",
      "Buyer requirement checklists",
    ],
    icon: FileCheck2,
  },
  {
    id: "custom-trade-programs",
    title: "Custom Trade & Pilot Programs",
    tag: "Tailored Scope",
    summary:
      "Dummy card for multi-step engagements combining product sourcing, association outreach, and trial shipments.",
    deliverables: [
      "Custom scope & timeline",
      "Pilot batch management",
      "Post-pilot review & scaling",
    ],
    icon: ShieldCheck,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Scope & Requirements",
    description:
      "Define your target products, volumes, compliance needs, or partnership goals.",
  },
  {
    step: "02",
    title: "Vetting & Alignment",
    description:
      "Review sample specs, supplier or partner options, timelines, and commercial terms.",
  },
  {
    step: "03",
    title: "Execution & Follow-Through",
    description:
      "Coordinate production, documentation, and shipment milestones through completion.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        {/* Hero */}
        <section className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Services
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl">
            Practical trade and sourcing support between Nepal and Canada.
          </h1>
          <p className="text-lg leading-relaxed text-gray-600">
            Explore dummy sample services showing how Nepalcan Global Ventures
            Inc. can structure cross-border sourcing, market introductions, and
            supply coordination.
          </p>
          <div className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900">
            Sample service descriptions — Replace with your confirmed offerings
            before launch
          </div>
        </section>

        {/* Services Grid */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sampleServices.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs transition-colors hover:border-gray-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-900">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-800">
                      {service.tag}
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold tracking-tight text-gray-950">
                    {service.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-gray-600">
                    {service.summary}
                  </p>

                  <ul className="space-y-1.5 pt-1 text-xs text-gray-700">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-gray-100 pt-4">
                  <Link
                    href={`/contact?topic=${encodeURIComponent("Commercial Services")}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-gray-950 hover:underline"
                  >
                    <span>Discuss this service</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        {/* How an Engagement Works */}
        <section className="space-y-8 border-t border-gray-200 pt-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl">
              How Engagements Typically Flow
            </h2>
            <p className="text-sm text-gray-600">
              A straightforward three-step structure to keep expectations clear
              from initial inquiry to delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="space-y-2 rounded-2xl border border-gray-200 bg-gray-50/70 p-6"
              >
                <span className="text-xs font-semibold text-gray-400">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-semibold text-gray-950">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="flex flex-col justify-between gap-6 rounded-2xl bg-gray-950 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl space-y-1.5">
            <h2 className="text-2xl font-semibold tracking-tight">
              Need help scoping a cross-border project?
            </h2>
            <p className="text-sm text-gray-300">
              Share what you are looking to source, ship, or build and we can
              outline next steps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/product"
              className="rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Browse Products
            </Link>
            <Link
              href="/contact"
              className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-gray-950 transition-colors hover:bg-gray-100"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
