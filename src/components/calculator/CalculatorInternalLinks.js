import Link from "next/link";
import { calculators, getRelatedCalculators } from "@/lib/calculators";
import { calculatorPath, categoryPath } from "@/lib/helpers/seo";

function LinkGrid({ items }) {
  return (
    <div className="mt-3 grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <Link
          key={item.slug}
          href={calculatorPath(item)}
          className="rounded-lg border border-slate-200 bg-white p-3 text-sm font-semibold text-slate-800 transition hover:border-[#04b488]/40 hover:bg-[#e9faf3] hover:text-[#04b488]"
        >
          {item.title}
        </Link>
      ))}
    </div>
  );
}

export default function CalculatorInternalLinks({ calculator }) {
  const related = getRelatedCalculators(calculator);
  const popular = calculators
    .filter((item) => ["sip", "emi", "fd", "rd", "ppf", "compound-interest", "income-tax", "gst"].includes(item.slug))
    .filter((item) => item.slug !== calculator.slug)
    .slice(0, 6);
  const trending = calculators
    .filter((item) => ["mutual-fund-returns", "home-loan", "retirement", "cagr", "xirr", "car-loan"].includes(item.slug))
    .filter((item) => item.slug !== calculator.slug)
    .slice(0, 6);
  const categories = Array.from(new Set(calculators.map((item) => item.category)));

  return (
    <section className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition hover:bg-[#f8f8f8]">
      <h2 className="text-xl font-bold text-slate-950">Explore more financial calculators</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Compare this {calculator.title.toLowerCase()} with related tools, popular calculators, and category pages to plan the next money decision.
      </p>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#503468]">Related calculators</h3>
          <LinkGrid items={related} />
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#503468]">Popular calculators</h3>
          <LinkGrid items={popular} />
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#503468]">Trending calculators</h3>
          <LinkGrid items={trending} />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {categories.map((category) => (
          <Link
            key={category}
            href={categoryPath(category)}
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#503468] transition hover:border-[#04b488] hover:bg-[#e9faf3] hover:text-[#04b488]"
          >
            {category} calculators
          </Link>
        ))}
      </div>
    </section>
  );
}
