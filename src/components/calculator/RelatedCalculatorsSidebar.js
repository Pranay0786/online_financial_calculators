import Link from "next/link";
import { calculators, getRelatedCalculators } from "@/lib/calculators";
import { calculatorPath, categoryPath } from "@/lib/helpers/seo";
import RelatedCalculators from "./RelatedCalculators";

export default function RelatedCalculatorsSidebar({ calculator }) {
  const related = getRelatedCalculators(calculator);
  const popular = calculators
    .filter((item) => ["sip", "emi", "income-tax", "gst", "fd", "ppf", "xirr", "nps"].includes(item.slug))
    .filter((item) => item.slug !== calculator.slug);
  const categories = Array.from(new Set(calculators.map((item) => item.category)));
  const trending = calculators.filter((item) => ["sip", "mutual-fund-returns", "home-loan", "income-tax"].includes(item.slug));

  return (
    <aside className="grid gap-5 lg:sticky lg:top-5 lg:self-start">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
        <h2 className="text-base font-bold text-slate-950">Related calculators</h2>
        <div className="mt-4"><RelatedCalculators calculators={related} /></div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
        <h2 className="text-base font-bold text-slate-950">Popular tools</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {popular.map((item) => (
            <Link
              key={item.slug}
              href={calculatorPath(item)}
              className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#04b488]/40 hover:bg-[#e9faf3] hover:text-[#04b488]"
            >
              {item.title.replace(" Calculator", "")}
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
        <h2 className="text-base font-bold text-slate-950">Categories</h2>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {categories.map((item) => (
            <Link key={item} href={categoryPath(item)} className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-[#e9faf3] hover:text-[#04b488]">
              {item}
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
        <h2 className="text-base font-bold text-slate-950">Trending calculators</h2>
        <div className="mt-4"><RelatedCalculators calculators={trending.filter((item) => item.slug !== calculator.slug)} /></div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
        <h2 className="text-base font-bold text-slate-950">Recently viewed</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Your current session keeps related tools close by as you explore the hub.</p>
        <div className="mt-4 rounded-lg bg-[#E0C0FF]/40 p-3 text-sm font-bold text-[#503468]">{calculator.title}</div>
      </div>

      <div className="rounded-xl bg-[#503468] p-5 text-white shadow-sm">
        <p className="text-sm font-bold">Plan with better assumptions</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Try conservative, expected, and optimistic values before making a financial decision.
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex rounded-md bg-white px-4 py-2 text-sm font-bold text-[#503468] transition hover:bg-[#e9faf3] hover:text-[#04b488]"
        >
          View all calculators
        </Link>
      </div>
    </aside>
  );
}
