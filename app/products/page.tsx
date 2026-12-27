"use client";

import { useState } from "react";
import { PageIntro } from "../components/page-intro";
import { ProductCard } from "../components/product-card";
import { ProductCTA } from "../components/product-cta";
import { products, type ProductCategory } from "../data/products";

type ProductFilter = "All products" | ProductCategory;
const categories: ProductFilter[] = ["All products", "Lentils", "Pulses"];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductFilter>("All products");
  const visibleProducts =
    selectedCategory === "All products"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:space-y-14">
        <PageIntro
          title="Quality lentils and pulses for your market."
          description="Browse our selection of red and green lentils, masoor dal, and chickpeas. Share your required variety and destination market for wholesale information."
        />

        <section aria-label="Filter products">
          <div className="flex flex-col gap-4 border-y border-gray-200 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product categories">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-gray-900 text-white"
                        : "bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-gray-500" aria-live="polite">
              {visibleProducts.length} products
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </section>

        <ProductCTA
          title="Need a specific grade or volume?"
          subtitle="Send us the product, quantity, and destination you have in mind. We’ll get back to you with the details."
        />
      </div>
    </main>
  );
}
