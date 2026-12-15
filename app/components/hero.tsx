import { Globe3D, GlobeMarker } from "@/components/ui/3d-globe";

export const sampleMarkers: GlobeMarker[] = [
  {
    lat: 27.7172,
    lng: 85.324,
    src: "🇳🇵", 
    label: "Kathmandu",
  },
  {
    lat: 45.4215,
    lng: -75.6972,
    src: "🇨🇦",
    label: "Ottawa",
  },
];

export function Hero() {
  return (
    <div
      className="relative m-auto flex flex-col items-center w-full max-w-300 overflow-hidden 
      p-10 shadow-black/10 sm:my-24 sm:h-75 md:h-150 dark:bg-neutral-900"
    >
      <h2 className="mb-4 text-2xl font-bold text-neutral-900 dark:text-white ">
        Form Canada to Nepal
      </h2>
      <p className="max-w-lg text-balance text-neutral-600 dark:text-neutral-400">
        All you get is the best Quality of Beans
      </p>
      <Globe3D
        className="absolute -bottom-96 -left-0 h-[900px]"
        markers={sampleMarkers}
        config={{
          atmosphereColor: "#4da6ff",
          atmosphereIntensity: 20,
          bumpScale: 5,
          autoRotateSpeed: 0.3,
        }}
      />
    </div>
  );
}
