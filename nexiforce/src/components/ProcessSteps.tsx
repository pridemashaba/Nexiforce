import { processSteps } from "../data/process";

/** The numbers are the order the work happens in. */
export default function ProcessSteps({ onDark = false }: { onDark?: boolean }) {
  return (
    <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
      {processSteps.map((step, i) => (
        <li key={step.title} className={`border-t-2 pt-5 ${onDark ? "border-navy-600" : "border-line"}`}>
          <h3 className={`flex gap-3 text-h3 ${onDark ? "text-white" : ""}`}>
            <span className={onDark ? "text-cyan" : "text-brand"}>{i + 1}</span>
            {step.title}
          </h3>
          <p className={`mt-2.5 leading-relaxed ${onDark ? "text-slate-300" : "text-ink-soft"}`}>{step.body}</p>
          <p className={`mt-3 text-[0.9375rem] leading-relaxed ${onDark ? "text-white" : ""}`}>
            <strong>What to expect:</strong> {step.expect}
          </p>
        </li>
      ))}
    </ol>
  );
}
