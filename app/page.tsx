import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Globe2,
  Handshake,
  Package,
  ShieldCheck,
} from "lucide-react";
import { Hero } from "./components/hero";
import { ProductCard } from "./components/product-card";
import { ProductCTA } from "./components/product-cta";
import { products } from "./data/products";

const corridorHighlights = [
  {
    region: "Nepal Corridor",
    subtitle: "Producer & Origin Sourcing",
    description:
      "Placeholder overview of sourcing specialty goods, textiles, agricultural items, and regional craft from partner producers across Nepal.",
    points: [
      "Sample & specification alignment",
      "Batch lot & quality coordination",
      "Export-ready packaging support",
    ],
  },
  {
    region: "Canada Corridor",
    subtitle: "North American Market Access",
    description:
      "Placeholder overview of connecting cross-border supply with Canadian distributors, retailers, commercial buyers, and partner networks.",
    points: [
      "Wholesale & B2B inquiries",
      "Documentation & customs readiness",
      "Long-term commercial relationships",
    ],
  },
];

const featuredProducts = [products[0], products[1], products[3]];

const coreServices = [
  {
    title: "Cross-Border Sourcing",
    description:
      "Identify vetted suppliers, review samples, and align MOQs and timelines before orders scale.",
    icon: Package,
  },
  {
    title: "Market Entry & Trade Advisory",
    description:
      "Scope commercial opportunities, introductions, and phased rollout steps across Nepal and Canada.",
    icon: Compass,
  },
  {
    title: "Logistics & Readiness",
    description:
      "Coordinate shipping schedules, packaging checks, and documentation hand-offs with clarity.",
    icon: ShieldCheck,
  },
];

const featuredAssociations = [
  {
    name: "Sample Himalayan Commerce Guild",
    region: "Nepal",
    focus: "Export Standards & Trade Forums",
  },
  {
    name: "Sample Pacific-Maple Trade Forum",
    region: "Canada",
    focus: "B2B Introductions & Market Entry",
  },
  {
    name: "Sample North Star Freight & Customs Alliance",
    region: "Canada",
    focus: "Logistics & Customs Readiness",
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 sm:py-20">
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              About Nepalcan Global Ventures Inc.
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-gray-950 sm:text-4xl">
              A practical bridge between Nepal and Canada.
            </h2>
            <p className="text-base leading-relaxed text-gray-600">
              We focus on dependable cross-border commerce—bringing together
              curated products, structured trade services, and partner
              associations so businesses can collaborate with confidence.
            </p>
            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-950 hover:underline"
              >
                <span>Learn more about us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-5 space-y-1.5">
              <Globe2 className="h-5 w-5 text-gray-800" aria-hidden="true" />
              <p className="text-sm font-semibold text-gray-950">
                Bilateral Focus
              </p>
              <p className="text-xs leading-relaxed text-gray-600">
                Aligned workflows between Nepal origins and Canadian markets.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-5 space-y-1.5">
              <Handshake className="h-5 w-5 text-gray-800" aria-hidden="true" />
              <p className="text-sm font-semibold text-gray-950">
                Partner-First Model
              </p>
              <p className="text-xs leading-relaxed text-gray-600">
                Built around transparent specs, clear terms, and lasting ties.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-8 border-t border-gray-200 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                Products
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-gray-950">
                Lentils & pulses
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-semibold text-gray-950 hover:underline"
            >
              <span>Explore full catalog</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        <section className="space-y-8 border-t border-gray-200 pt-16">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Cross-Border Corridor
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-gray-950">
              Connecting origin capabilities with North American demand.
            </h2>
            <p className="text-sm leading-relaxed text-gray-600">
              Placeholder corridor summary—customize with your exact hubs,
              shipping lanes, and sector priorities.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {corridorHighlights.map((corridor) => (
              <div
                key={corridor.region}
                className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 space-y-4 shadow-2xs"
              >
                <div className="space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                    {corridor.subtitle}
                  </span>
                  <h3 className="text-2xl font-semibold tracking-tight text-gray-950">
                    {corridor.region}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-gray-600">
                  {corridor.description}
                </p>
                <ul className="space-y-2 border-t border-gray-100 pt-4 text-sm text-gray-700">
                  {corridor.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8 border-t border-gray-200 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                Services
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-gray-950">
                Structured support from sourcing to delivery.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-sm font-semibold text-gray-950 hover:underline"
            >
              <span>All services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {coreServices.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="rounded-2xl border border-gray-200 bg-white p-6 space-y-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-950">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-8 border-t border-gray-200 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                Associations
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-gray-950">
                Sample partner & trade network highlights.
              </h2>
            </div>
            <Link
              href="/associations"
              className="inline-flex items-center gap-1 text-sm font-semibold text-gray-950 hover:underline"
            >
              <span>View associations</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredAssociations.map((assoc) => (
              <div
                key={assoc.name}
                className="rounded-2xl border border-gray-200 bg-gray-50/60 p-6 space-y-2"
              >
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1.5 font-medium text-gray-700">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {assoc.region}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-gray-950">
                  {assoc.name}
                </h3>
                <p className="text-sm text-gray-600">{assoc.focus}</p>
              </div>
            ))}
          </div>
        </section>

        <ProductCTA
          title="Ready to explore sourcing or partnerships?"
          subtitle="Reach out with your product interests, target quantities, or cross-border project goals."
        />
      </div>
    </main>
  );
}
