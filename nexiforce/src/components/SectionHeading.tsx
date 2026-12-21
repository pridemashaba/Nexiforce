type Props = { title: string; subtitle?: string; onDark?: boolean; className?: string };

export default function SectionHeading({ title, subtitle, onDark, className = "" }: Props) {
  return (
    <div className={`rise max-w-measure ${className}`}>
      <h2 className={`text-h2 ${onDark ? "text-white" : "text-ink"}`}>{title}</h2>
      {subtitle && <p className={`mt-4 text-lead ${onDark ? "text-slate-300" : "text-ink-soft"}`}>{subtitle}</p>}
    </div>
  );
}
