import Link from "next/link";

type BrandMarkProps = {
  href?: string;
  invert?: boolean;
  subtitle?: string;
};

export function BrandMark({
  href = "/",
  invert = false,
  subtitle = "Personal finance",
}: BrandMarkProps) {
  const badgeClass = invert
    ? "border-white/18 bg-white/10 text-white"
    : "border-[var(--line)] bg-white/80 text-[var(--accent)]";
  const titleClass = invert ? "text-white" : "text-[var(--foreground)]";
  const subtitleClass = invert ? "text-white/65" : "text-[var(--muted)]";

  return (
    <Link href={href} className="inline-flex items-center gap-3">
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-2xl border text-sm font-semibold tracking-[0.18em] ${badgeClass}`}
      >
        PET
      </div>
      <div>
        <p className={`text-sm font-semibold tracking-tight ${titleClass}`}>
          Personal Expense Tracker
        </p>
        <p className={`text-xs uppercase tracking-[0.24em] ${subtitleClass}`}>
          {subtitle}
        </p>
      </div>
    </Link>
  );
}
