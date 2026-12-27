import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Globe3D, type GlobeMarker } from "@/components/ui/3d-globe";

export const sampleMarkers: GlobeMarker[] = [
  {
    lat: 27.7172,
    lng: 85.324,
    src: "https://flagcdn.com/w80/np.png",
    label: "Kathmandu, Nepal",
  },
  {
    lat: 45.4215,
    lng: -75.6972,
    src: "https://flagcdn.com/w80/ca.png",
    label: "Ottawa, Canada",
  },
];

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl  grid-cols-1 items-center px-4 pt-8 sm:px-6 lg:min-h-[38rem] lg:grid-cols-[0.9fr_1.1fr] lg:pt-0">
      <div className="relative z-10 mx-auto max-w-xl space-y-5 text-center lg:mx-0 lg:text-left">
        <h2 className="text-balance text-2xl leading-tight font-semibold tracking-tight text-gray-950 sm:text-3xl lg:text-4xl">
          From Canada to Nepal, bringing you the best beans.
        </h2>
        <p className="mx-auto max-w-lg text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
          We bring together dependable products, structured trade services, and
          partner associations so businesses can collaborate across borders
          with confidence.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-700"
          >
            Explore products
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white/80 px-5 py-3 text-sm font-semibold text-gray-900 transition hover:bg-white"
          >
            About us
          </Link>
        </div>
      </div>

      <div className="relative -mx-6  mt-[-1rem] sm:mx-0 lg:mt-0">
        <Globe3D
          className="h-[clamp(22rem,82vw,38rem)] w-full"
          markers={sampleMarkers}
          config={{
            atmosphereColor: "#4da6ff",
            atmosphereIntensity: 20,
            bumpScale: 5,
            autoRotateSpeed: 0.3,
          }}
        />
      </div>
    </section>
  );
}
