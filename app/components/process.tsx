const steps = [
  {
    number: "01",
    title: "Source",
    description:
      "We work with reliable Canadian suppliers and verify every shipment.",
  },
  {
    number: "02",
    title: "Prepare",
    description:
      "Packaging, documentation, and export requirements are carefully handled.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "We coordinate freight and keep you informed until arrival in Nepal.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="bg-[var(--forest)] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="eyebrow !text-[var(--lime)]">
              Simple from source to shelf
            </p>
            <h2 className="mt-4 max-w-md text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl">
              One clear process. No unnecessary complexity.
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="bg-[var(--forest)] p-7 lg:p-8">
                <span className="font-[family-name:var(--font-patrick)] text-3xl text-[var(--lime)]">
                  {step.number}
                </span>
                <h3 className="mt-8 text-xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/55">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
