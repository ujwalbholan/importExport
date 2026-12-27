interface PageIntroProps {
  title: string;
  description: string;
}

export function PageIntro({ title, description }: PageIntroProps) {
  return (
    <section className="w-full max-w-3xl space-y-3 sm:space-y-4">
      <h2 className="text-balance text-2xl leading-tight font-semibold tracking-tight text-gray-950 sm:text-3xl md:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
        {description}
      </p>
    </section>
  );
}
