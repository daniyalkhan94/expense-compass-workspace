type SectionCard = {
  label: string;
  value: string;
  detail: string;
};

type DashboardSectionViewProps = {
  eyebrow: string;
  title: string;
  description: string;
  cards: SectionCard[];
};

export function DashboardSectionView({
  eyebrow,
  title,
  description,
  cards,
}: DashboardSectionViewProps) {
  return (
    <section className="glass-panel rounded-[32px] p-6 sm:p-8">
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
          {eyebrow}
        </p>
        <h2 className="section-title mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ink-soft)] sm:text-base">
          {description}
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-[28px] border border-[var(--line)] bg-white/70 p-5"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
              {card.label}
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">
              {card.value}
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--ink-soft)]">
              {card.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
