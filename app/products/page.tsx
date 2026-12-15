"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, PackageCheck } from "lucide-react";

type ProductCategory =
  | "All"
  | "Specialty Goods"
  | "Textiles & Craft"
  | "Agri & Botanicals";

interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  origin: string;
  moq: string;
  description: string;
  highlights: string[];
}

const sampleProducts: ProductItem[] = [
  {
    id: "himalayan-high-grown-tea",
    name: "Sample High-Grown Orthodox Tea",
    category: "Specialty Goods",
    origin: "Ilam, Nepal → Export Ready",
    moq: "Sample MOQ: 25 kg",
    description:
      "Placeholder catalog listing for loose-leaf and bulk specialty tea sourced for North American retail and hospitality buyers.",
    highlights: [
      "Whole-leaf grading",
      "Moisture-sealed export packs",
      "Custom labeling",
    ],
  },
  {
    id: "handloom-wool-throws",
    name: "Sample Handloom Wool & Cashmere Throws",
    category: "Textiles & Craft",
    origin: "Kathmandu Valley, Nepal",
    moq: "Sample MOQ: 50 units",
    description:
      "Dummy product card showcasing woven home textiles and cold-weather accessories suited for seasonal Canadian retail.",
    highlights: [
      "Natural fiber blends",
      "Assorted weave patterns",
      "Retail hangtag options",
    ],
  },
  {
    id: "mountain-spices-herbs",
    name: "Sample Dried Culinary Spices & Herbs",
    category: "Agri & Botanicals",
    origin: "Western & Central Hills, Nepal",
    moq: "Sample MOQ: 100 kg",
    description:
      "Placeholder listing for whole and ground spices and culinary botanicals intended for food processors and specialty grocers.",
    highlights: [
      "Batch lot tracking",
      "Food-grade bulk sacks",
      "Lab COA ready",
    ],
  },
  {
    id: "artisan-felt-goods",
    name: "Sample Felted Home & Pet Goods",
    category: "Textiles & Craft",
    origin: "Lalitpur, Nepal",
    moq: "Sample MOQ: 100 units",
    description:
      "Dummy entry for handcrafted wool felt items with options for custom colors, sizing, and private-label packaging.",
    highlights: [
      "Hand-felted construction",
      "Custom colorways",
      "Lightweight shipping",
    ],
  },
  {
    id: "single-origin-coffee",
    name: "Sample Shade-Grown Highland Coffee",
    category: "Specialty Goods",
    origin: "Gulmi & Palpa, Nepal",
    moq: "Sample MOQ: 60 kg (Jute/GrainPro)",
    description:
      "Placeholder green or roasted coffee entry designed for roasters exploring small-lot Himalayan origins.",
    highlights: [
      "GrainPro lined bags",
      "Harvest traceability",
      "Sample roast lots",
    ],
  },
  {
    id: "wellness-botanical-extracts",
    name: "Sample Botanical Oils & Ingredients",
    category: "Agri & Botanicals",
    origin: "Nepal → Canada Distribution",
    moq: "Sample MOQ: 20 L / 25 kg",
    description:
      "Dummy catalog card for plant-based raw materials and botanical inputs supporting personal care and wellness formulators.",
    highlights: [
      "SDS & spec sheets",
      "Drum & jerrycan formats",
      "B2B inquiry only",
    ],
  },
];

const categories: ProductCategory[] = [
  "All",
  "Specialty Goods",
  "Textiles & Craft",
  "Agri & Botanicals",
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("All");

  const filteredProducts =
    selectedCategory === "All"
      ? sampleProducts
      : sampleProducts.filter((item) => item.category === selectedCategory);

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 sm:py-16">
        {/* Page Header */}
        <section className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Product Catalog
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl">
            Curated goods bridging Nepal and Canada.
          </h1>
          <p className="text-lg leading-relaxed text-gray-600">
            Browse dummy sample products below to preview how categories,
            minimum order quantities (MOQs), and sourcing details can be
            organized for wholesale and trade inquiries.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900">
            <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Placeholder catalog items — Replace with your live SKUs</span>
          </div>
        </section>

        {/* Category Filter Bar */}
        <section className="flex flex-wrap items-center justify-between gap-4 border-y border-gray-200 py-4">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Product categories"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-gray-950 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-medium text-gray-500">
            Showing {filteredProducts.length} of {sampleProducts.length} sample
            items
          </p>
        </section>

        {/* Products Grid */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-2xs transition-colors hover:border-gray-300"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-800">
                    {product.category}
                  </span>
                  <span className="text-xs font-medium text-gray-500">
                    {product.moq}
                  </span>
                </div>

                <h2 className="text-xl font-semibold tracking-tight text-gray-950">
                  {product.name}
                </h2>

                <p className="text-xs text-gray-500">{product.origin}</p>

                <p className="text-sm leading-relaxed text-gray-600">
                  {product.description}
                </p>

                <ul className="space-y-1.5 pt-2 text-xs text-gray-700">
                  {product.highlights.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-4">
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-gray-950 hover:underline"
                >
                  <span>Request wholesale info</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        {/* Bottom CTA */}
        <section className="flex flex-col justify-between gap-6 rounded-2xl bg-gray-950 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl space-y-1.5">
            <h2 className="text-2xl font-semibold tracking-tight">
              Looking for custom sourcing or bulk supply?
            </h2>
            <p className="text-sm text-gray-300">
              Share your target volume, specifications, or destination market
              and we can follow up with details.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-gray-950 transition-colors hover:bg-gray-100"
          >
            Get in Touch
          </Link>
        </section>
      </div>
    </main>
  );
}
