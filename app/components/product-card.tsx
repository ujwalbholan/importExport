import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface ProductCardProps {
  name: string;
  category: string;
  variety: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export function ProductCard({
  name,
  category,
  variety,
  description,
  details,
  image,
  imageAlt,
  imagePosition,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ objectPosition: imagePosition ?? "center" }}
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
            {category}
          </span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-gray-950">
          {name}
        </h2>
        <p className="mt-1 text-sm font-medium text-gray-600">{variety}</p>
        <p className="mt-4 flex-1 text-sm leading-6 text-gray-600">
          {description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-gray-100 pt-4 text-xs text-gray-500">
          {details.map((detail) => (
            <li
              key={detail}
              className="before:mr-2 before:text-[#a86b3c] before:content-['•']"
            >
              {detail}
            </li>
          ))}
        </ul>

        <Link
          href={`/contact?product=${encodeURIComponent(name)}`}
          className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-gray-900 underline decoration-gray-300 underline-offset-4 transition hover:decoration-gray-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
        >
          Ask about this product
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
