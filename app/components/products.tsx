function LentilsVisual() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 300"
      className="absolute bottom-[-35px] right-[-20px] h-[300px] w-[520px] transition duration-500 group-hover:scale-[1.03]"
    >
      <ellipse
        cx="300"
        cy="270"
        rx="230"
        ry="58"
        fill="#8c4f31"
        opacity=".28"
      />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => (
        <ellipse
          key={i}
          cx={105 + (i % 5) * 86 + (i % 2) * 18}
          cy={215 - Math.floor(i / 5) * 48}
          rx="44"
          ry="19"
          fill={i % 3 === 0 ? "#d6a14e" : i % 3 === 1 ? "#9f4f38" : "#6f7f44"}
          transform={`rotate(${i % 2 ? 12 : -10} ${105 + (i % 5) * 86 + (i % 2) * 18} ${215 - Math.floor(i / 5) * 48})`}
        />
      ))}
    </svg>
  );
}

function PulsesVisual() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 300"
      className="absolute bottom-[-20px] right-[-10px] h-[300px] w-[520px] transition duration-500 group-hover:scale-[1.03]"
    >
      <ellipse
        cx="300"
        cy="270"
        rx="220"
        ry="55"
        fill="#4d5a30"
        opacity=".22"
      />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => (
        <ellipse
          key={i}
          cx={120 + (i % 5) * 82 + (i % 2) * 16}
          cy={220 - Math.floor(i / 5) * 50}
          rx="36"
          ry="22"
          fill={i % 3 === 0 ? "#dec783" : i % 3 === 1 ? "#e6a95a" : "#b9b172"}
          transform={`rotate(${i % 2 ? 18 : -14} ${120 + (i % 5) * 82 + (i % 2) * 16} ${220 - Math.floor(i / 5) * 50})`}
        />
      ))}
    </svg>
  );
}

export function Products() {
  return (
    <section id="products" className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">What we trade</p>
            <h2 className="mt-4 text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl">
              Good staples.
              <br />
              Better connections.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-[var(--muted)] lg:justify-self-end">
            Currently focused on two everyday essentials, sourced for consistent
            quality and supplied through a dependable Canada–Nepal trade
            process.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <article className="group overflow-hidden rounded-md border border-[var(--line)] bg-white">
            <div className="lentil-art relative h-[300px] overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(14,71,58,.1),rgba(14,71,58,.72))]" />
              <div className="absolute left-6 top-6 rounded-md bg-white/90 px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--forest)]">
                Canadian lentils
              </div>
              <LentilsVisual />
            </div>
            <div className="p-7">
              <div className="flex items-start justify-between gap-5">
                <h3 className="text-3xl tracking-tight">Lentils</h3>
                <span className="rounded-md bg-[var(--cream)] px-3 py-1.5 text-xs font-bold text-[var(--forest)]">
                  01
                </span>
              </div>
              <p className="mt-3 max-w-md leading-7 text-[var(--muted)]">
                Green, red, and specialty lentil varieties selected for size,
                flavour, and dependable cooking quality.
              </p>
            </div>
          </article>

          <article className="group overflow-hidden rounded-md border border-[var(--line)] bg-white">
            <div className="pulse-art relative h-[300px] overflow-hidden">
              <div className="absolute left-6 top-6 rounded-md bg-white/90 px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--forest)]">
                Canadian pulses
              </div>
              <PulsesVisual />
            </div>
            <div className="p-7">
              <div className="flex items-start justify-between gap-5">
                <h3 className="text-3xl tracking-tight">Pulses</h3>
                <span className="rounded-md bg-[var(--cream)] px-3 py-1.5 text-xs font-bold text-[var(--forest)]">
                  02
                </span>
              </div>
              <p className="mt-3 max-w-md leading-7 text-[var(--muted)]">
                High-quality chickpeas, dry peas, and beans sourced from
                Canada’s trusted growing regions.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
