import { buildContentSections } from "@/data/calculator-content";
import FormulaExplanation from "./FormulaExplanation";

function SectionBody({ body }) {
  const paragraphs = Array.isArray(body) ? body : [body];

  return paragraphs.map((paragraph) => (
    <p key={paragraph} className="mt-1">
      {paragraph}
    </p>
  ));
}

export default function DescriptionSection({ calculator }) {
  const { education } = calculator;
  const sections = buildContentSections(calculator);
  const limitations = education.limitations || [education.notes].filter(Boolean);

  return (
    <section className="grid gap-5">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
        <h2 className="text-xl font-bold text-slate-950">Beginner guide to the {calculator.title}</h2>
        <div className="mt-4 grid gap-4 text-sm leading-7 text-slate-600 md:grid-cols-2">
          {sections.map(([title, body]) => (
            <div key={title}>
              <h3 className="font-bold text-[#503468]">{title}</h3>
              <SectionBody body={body} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <FormulaExplanation calculator={calculator} />
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
          <h2 className="text-xl font-bold text-[#503468]">Benefits</h2>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-[#503468]">
            {education.benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#166534]" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
          <h2 className="text-xl font-bold text-slate-950">Example</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{education.example}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
          <h2 className="text-xl font-bold text-slate-950">Limitations</h2>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-600">
            {limitations.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#503468]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
          <h2 className="text-xl font-bold text-slate-950">Common beginner mistakes</h2>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-600">
            {education.mistakes.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
          <h2 className="text-xl font-bold text-slate-950">Pro tips</h2>
          <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-600">
            {education.proTips.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#166534]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
