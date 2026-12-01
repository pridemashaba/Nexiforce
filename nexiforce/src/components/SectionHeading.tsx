type Props = { eyebrow?: string; title: string; subtitle?: string; center?: boolean };

export default function SectionHeading({ eyebrow, title, subtitle, center }: Props) {
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-navy">
        {title}
      </h2>
      {subtitle && <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">{subtitle}</p>}
    </div>
  );
}