import Link from "next/link";
import { ArrowUpRight, Building2, Globe2, Handshake } from "lucide-react";

type AssociationTier = "Trade Council" | "Supply Network" | "Regional Partner";

interface AssociationItem {
  id: string;
  name: string;
  tier: AssociationTier;
  region: string;
  summary: string;
  focusAreas: string[];
  website: string;
}

const sampleAssociations: AssociationItem[] = [
  {
    id: "himalayan-commerce-guild",
    name: "Sample Himalayan Commerce Guild",
    tier: "Trade Council",
    region: "Kathmandu & Bagmati, Nepal",
    summary:
      "Placeholder trade body supporting export readiness, producer standards, and regional business introductions.",
    focusAreas: ["Export Standards", "Producer Outreach", "Trade Forums"],
    website: "https://example.com/himalayan-commerce",
  },
  {
    id: "pacific-maple-trade-forum",
    name: "Sample Pacific-Maple Trade Forum",
    tier: "Trade Council",
    region: "Vancouver & Toronto, Canada",
    summary:
      "Sample bilateral networking group connecting North American importers, distributors, and cross-border ventures.",
    focusAreas: ["Market Entry", "B2B Introductions", "Policy Briefings"],
    website: "https://example.com/pacific-maple",
  },
  {
    id: "highland-craft-collective",
    name: "Sample Highland Craft & Agro Collective",
    tier: "Supply Network",
    region: "Pokhara & Lalitpur, Nepal",
    summary:
      "Dummy cooperative network representing small-batch artisans and agricultural suppliers scaling for international demand.",
    focusAreas: ["Batch Sourcing", "Quality Checks", "Community Cooperatives"],
    website: "https://example.com/highland-collective",
  },
  {
    id: "north-star-logistics-alliance",
    name: "Sample North Star Freight & Customs Alliance",
    tier: "Supply Network",
    region: "Montreal & Calgary, Canada",
    summary:
      "Placeholder logistics group focused on customs documentation, freight coordination, and warehouse distribution.",
    focusAreas: ["Customs Readiness", "Cold & Dry Freight", "Port Hand-offs"],
    website: "https://example.com/north-star-logistics",
  },
  {
    id: "evergreen-enterprise-circle",
    name: "Sample Evergreen Enterprise Circle",
    tier: "Regional Partner",
    region: "Ottawa, Canada",
    summary:
      "Dummy advisory circle sharing market research, compliance checklists, and commercial mentorship for growing firms.",
    focusAreas: ["Market Research", "Compliance", "Advisory"],
    website: "https://example.com/evergreen-circle",
  },
  {
    id: "annapurna-business-chamber",
    name: "Sample Annapurna Regional Business Network",
    tier: "Regional Partner",
    region: "Butwal & Chitwan, Nepal",
    summary:
      "Sample regional chamber connecting local enterprises with cross-border buyers and training workshops.",
    focusAreas: ["Regional Growth", "Supplier Vetting", "Workshops"],
    website: "https://example.com/annapurna-network",
  },
];

const partnershipBenefits = [
  {
    title: "Vetted Cross-Border Introductions",
    description:
      "Sample benefit highlighting how partner associations help verify counterparties and streamline early outreach.",
    icon: Handshake,
  },
  {
    title: "Shared Market & Sector Insights",
    description:
      "Placeholder note on exchanging regional demand trends, packaging expectations, and trade updates.",
    icon: Globe2,
  },
  {
    title: "Collaborative Programs",
    description:
      "Dummy highlight for joint roundtables, supplier showcases, and pilot trade initiatives.",
    icon: Building2,
  },
];

export default function AssociationsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        {/* Header */}
        <section className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Associations & Affiliations
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl">
            Partner networks supporting Nepal–Canada commerce.
          </h1>
          <p className="text-lg leading-relaxed text-gray-600">
            Below is dummy sample data illustrating how Nepalcan Global Ventures
            Inc. can showcase trade councils, supply cooperatives, and regional
            partners.
          </p>
          <div className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900">
            Sample / Dummy Data — Replace with verified partners before launch
          </div>
        </section>

        {/* Partnership Value */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {partnershipBenefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="space-y-2.5 rounded-2xl border border-gray-200 bg-gray-50/70 p-6"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-800">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="text-base font-semibold text-gray-950">
                  {benefit.title}
                </h2>
                <p className="text-sm leading-relaxed text-gray-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </section>

        {/* Sample Associations Grid */}
        <section className="space-y-6 border-t border-gray-200 pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl">
                Featured Dummy Associations
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Placeholder cards with sample regions, focus tags, and external
                links.
              </p>
            </div>
            <span className="text-xs font-medium text-gray-500">
              {sampleAssociations.length} sample entries
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sampleAssociations.map((assoc) => (
              <article
                key={assoc.id}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs transition-colors hover:border-gray-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-800">
                      {assoc.tier}
                    </span>
                    <span className="text-xs text-gray-500">
                      {assoc.region}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-gray-950">
                    {assoc.name}
                  </h3>

                  <p className="text-sm leading-relaxed text-gray-600">
                    {assoc.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {assoc.focusAreas.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-gray-200 px-2.5 py-0.5 text-xs text-gray-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-gray-100 pt-4">
                  <Link
                    href={assoc.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-gray-900 hover:underline"
                  >
                    <span>Visit partner profile</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="flex flex-col justify-between gap-6 rounded-2xl bg-gray-950 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl space-y-1.5">
            <h2 className="text-2xl font-semibold tracking-tight">
              Interested in partnering with us?
            </h2>
            <p className="text-sm text-gray-300">
              Reach out to discuss trade collaborations, supplier networks, or
              regional initiatives.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-gray-950 transition-colors hover:bg-gray-100"
          >
            Contact Us
          </Link>
        </section>
      </div>
    </main>
  );
}
