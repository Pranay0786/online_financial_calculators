import { buildContentSections } from "@/data/calculator-content";
import FormulaExplanation from "./FormulaExplanation";

export default function DescriptionSection({ calculator }) {
  const { education } = calculator;
  const sections = buildContentSections(calculator);

  return (
    <section className="grid gap-5">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold text-slate-950">Beginner guide</h2>
        <div className="mt-4 grid gap-4 text-sm leading-7 text-slate-600 md:grid-cols-2">
          {sections.map(([title, body]) => (
            <div key={title}>
              <h3 className="font-bold text-slate-800">{title}</h3>
              <p className="mt-1">{body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <FormulaExplanation calculator={calculator} />
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-5 shadow-sm">
          <h2 className="text-xl font-bold text-emerald-950">Benefits</h2>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-emerald-900">
            {education.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold text-slate-950">Common beginner mistakes</h2>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-600">
            {education.mistakes.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold text-slate-950">Pro tips</h2>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-600">
            {education.proTips.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
