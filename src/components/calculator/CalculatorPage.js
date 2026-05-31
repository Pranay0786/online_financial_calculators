"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { calculators, categories, getCalculator } from "@/data/calculators";
import { getInitialValues, updateCalculatorValue } from "@/lib/calculator-engine";
import { calculatorPath, categoryPath, slugify } from "@/lib/helpers/seo";
import CalculatorInternalLinks from "./CalculatorInternalLinks";
import CalculatorHeader from "./CalculatorHeader";
import CalculatorControls from "./CalculatorControls";
import DescriptionSection from "./DescriptionSection";
import FAQAccordion from "./FAQAccordion";
import RelatedCalculatorsSidebar from "./RelatedCalculatorsSidebar";
import ResultSummaryCards from "./ResultSummaryCards";

const ChartSection = dynamic(() => import("./ChartSection"), {
  ssr: false,
  loading: () => <div className="h-80 rounded-xl border border-slate-200 bg-white p-5 shadow-sm" />,
});

export default function CalculatorPage({ calculator: providedCalculator, calculatorSlug }) {
  const calculator = providedCalculator || getCalculator(calculatorSlug) || calculators[0];
  const [values, setValues] = useState(() => getInitialValues(calculator));
  const result = useMemo(() => calculator.calculate(values), [calculator, values]);

  function updateValue(key, nextValue) {
    setValues((current) => updateCalculatorValue(calculator, current, key, nextValue));
  }

  return (
    <main className="min-h-screen bg-[#f8fbf8] text-slate-950">
      <CalculatorHeader calculator={calculator} />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
        <div className="grid gap-6">
          <section className="grid gap-6 xl:grid-cols-[420px_1fr]">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
              <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-950">Enter details</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-500">Use sliders for speed or type exact values.</p>
                </div>
                <span className="rounded-full bg-[#E0C0FF]/50 px-3 py-1 text-xs font-bold text-[#503468]">Live</span>
              </div>
              <CalculatorControls calculator={calculator} values={values} onChange={updateValue} />
            </div>

            <div className="grid gap-5">
              <section aria-labelledby="results-heading" className="grid gap-3">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h2 id="results-heading" className="text-xl font-bold text-slate-950">Results</h2>
                    <p className="mt-1 text-sm leading-6 text-slate-500">Live estimate based on your current inputs.</p>
                  </div>
                </div>
                <ResultSummaryCards summary={result.summary} />
              </section>
              <ChartSection chart={result.chart} trend={result.trend} />
              {result.breakdown?.length ? (
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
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
          <CalculatorInternalLinks calculator={calculator} />
        </div>

        <RelatedCalculatorsSidebar calculator={calculator} />
      </section>
    </main>
  );
}

export function CalculatorDirectory({ initialQuery = "", initialCategory = "All" }) {
  const requestedCategory = Array.isArray(initialCategory) ? initialCategory[0] : initialCategory;
  const requestedQuery = Array.isArray(initialQuery) ? initialQuery[0] : initialQuery;
  const safeInitialCategory = categories.includes(requestedCategory) ? requestedCategory : "All";
  const [query, setQuery] = useState(requestedQuery || "");
  const [category, setCategory] = useState(safeInitialCategory);
  const filtered = calculators.filter((calculator) => {
    const term = query.trim().toLowerCase();
    const matchesCategory = category === "All" || calculator.category === category;
    const matchesTerm = !term || `${calculator.title} ${calculator.shortDescription} ${calculator.category}`.toLowerCase().includes(term);
    return matchesCategory && matchesTerm;
  });

  return (
    <main className="min-h-screen bg-[#f8fbf8] text-slate-950">
      <section className="border-b border-[#E0C0FF] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full bg-[#E0C0FF]/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#503468]">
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
              className="h-12 rounded-lg border border-slate-200 bg-white px-4 text-sm outline-none focus:border-[#166534] focus:ring-4 focus:ring-[#166534]/10"
            />
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`h-12 shrink-0 rounded-lg border px-4 text-sm font-bold transition ${
                    item === category
                      ? "border-[#166534] bg-[#166534] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#04b488]/40 hover:bg-[#e9faf3] hover:text-[#04b488]"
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
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#04b488]/40 hover:bg-[#f8f8f8] hover:shadow-md"
          >
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#503468]">{calculator.category}</span>
            <h2 className="mt-3 text-xl font-bold text-slate-950 group-hover:text-[#166534]">{calculator.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{calculator.shortDescription}</p>
            <span className="mt-5 inline-flex text-sm font-bold text-[#166534]">Open calculator</span>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-950">Browse calculators by category</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.filter((item) => item !== "All").map((item) => {
            const categoryCalculators = calculators.filter((calculator) => calculator.category === item).slice(0, 6);

            return (
              <section key={item} id={`${slugify(item)}-calculators`} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
                <h3 className="text-lg font-bold text-[#503468]">{item} calculators</h3>
                <div className="mt-3 grid gap-2">
                  {categoryCalculators.map((calculator) => (
                    <Link
                      key={calculator.slug}
                      href={calculatorPath(calculator)}
                      className="text-sm font-semibold text-slate-700 transition hover:text-[#166534]"
                    >
                      {calculator.title}
                    </Link>
                  ))}
                </div>
                <Link href={categoryPath(item)} className="mt-4 inline-flex text-xs font-bold uppercase tracking-[0.12em] text-[#166534]">
                  View {item.toLowerCase()} tools
                </Link>
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}
