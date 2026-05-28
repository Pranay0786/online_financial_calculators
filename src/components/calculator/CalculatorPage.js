"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { calculators, categories, getCalculator } from "@/data/calculators";
import { getInitialValues, updateCalculatorValue } from "@/lib/calculator-engine";
import { calculatorPath } from "@/lib/helpers/seo";
import CalculatorHeader from "./CalculatorHeader";
import CalculatorControls from "./CalculatorControls";
import DescriptionSection from "./DescriptionSection";
import FAQAccordion from "./FAQAccordion";
import RelatedCalculatorsSidebar from "./RelatedCalculatorsSidebar";
import ResultSummaryCards from "./ResultSummaryCards";

const ChartSection = dynamic(() => import("./ChartSection"), {
  ssr: false,
  loading: () => <div className="h-80 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" />,
});

export default function CalculatorPage({ calculator: providedCalculator, calculatorSlug }) {
  const calculator = providedCalculator || getCalculator(calculatorSlug) || calculators[0];
  const [values, setValues] = useState(() => getInitialValues(calculator));
  const result = useMemo(() => calculator.calculate(values), [calculator, values]);

  function updateValue(key, nextValue) {
    setValues((current) => updateCalculatorValue(calculator, current, key, nextValue));
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <CalculatorHeader calculator={calculator} />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
        <div className="grid gap-6">
          <section className="grid gap-6 xl:grid-cols-[420px_1fr]">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-950">Enter details</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-500">Use sliders for speed or type exact values.</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">Live</span>
              </div>
              <CalculatorControls calculator={calculator} values={values} onChange={updateValue} />
            </div>

            <div className="grid gap-5">
              <ResultSummaryCards summary={result.summary} />
              <ChartSection chart={result.chart} trend={result.trend} />
              {result.breakdown?.length ? (
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="text-lg font-bold text-slate-950">Result breakdown</h2>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    {result.breakdown.map(([label, value]) => (
                      <div key={label} className="rounded-lg bg-slate-50 p-3">
                        <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</dt>
                        <dd className="mt-1 break-words text-sm font-bold text-slate-900">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </div>
          </section>

          <DescriptionSection calculator={calculator} />
          <FAQAccordion faqs={calculator.faqs} />
        </div>

        <RelatedCalculatorsSidebar calculator={calculator} />
      </section>
    </main>
  );
}

export function CalculatorDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = calculators.filter((calculator) => {
    const term = query.trim().toLowerCase();
    const matchesCategory = category === "All" || calculator.category === category;
    const matchesTerm = !term || `${calculator.title} ${calculator.shortDescription} ${calculator.category}`.toLowerCase().includes(term);
    return matchesCategory && matchesTerm;
  });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
            Financial calculator hub
          </span>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
            Simple, visual calculators for money decisions.
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Explore loans, investments, tax, savings, salary, retirement, and business planning with beginner-friendly explanations and live charts.
          </p>
          <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto]">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search SIP, EMI, GST, XIRR..."
              className="h-12 rounded-lg border border-slate-200 bg-white px-4 text-sm outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"
            />
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`h-12 shrink-0 rounded-lg border px-4 text-sm font-bold transition ${
                    item === category
                      ? "border-emerald-700 bg-emerald-700 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {filtered.map((calculator) => (
          <Link
            key={calculator.slug}
            href={calculatorPath(calculator)}
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
          >
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">{calculator.category}</span>
            <h2 className="mt-3 text-xl font-bold text-slate-950 group-hover:text-emerald-800">{calculator.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{calculator.shortDescription}</p>
            <span className="mt-5 inline-flex text-sm font-bold text-emerald-700">Open calculator</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
