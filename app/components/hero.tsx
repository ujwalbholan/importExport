import { Globe3D, GlobeMarker } from "@/components/ui/3d-globe";

export const sampleMarkers: GlobeMarker[] = [
  {
    lat: 27.7172,
    lng: 85.324,
    src: "https://flagcdn.com/w80/np.png",
    label: "Kathmandu",
  },
  {
    lat: 45.4215,
    lng: -75.6972,
    src: "https://flagcdn.com/w80/ca.png",
    label: "Ottawa",
  },
];

export function Hero() {
  return (
    <div className="relative mx-auto flex min-h-128 w-full max-w-300 flex-col items-center overflow-hidden px-4 pt-8 text-center shadow-black/10 sm:my-16 sm:min-h-176 sm:px-8 sm:pt-12 lg:min-h-192 dark:bg-neutral-900">
      <h2 className="z-10 mb-3 text-xl font-bold text-neutral-900 dark:text-white sm:mb-4 sm:text-2xl md:text-3xl">
        Form Canada to Nepal
      </h2>
      <p className="z-10 max-w-lg px-2 text-sm text-balance text-neutral-600 dark:text-neutral-400 sm:text-base">
        All you get is the best Quality of Beans
      </p>
      <Globe3D
        className="-mt-2 h-[clamp(18rem,72vw,28rem)] sm:-mt-4 sm:h-[clamp(26rem,58vw,36rem)] lg:h-[clamp(32rem,45vw,42rem)]"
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
