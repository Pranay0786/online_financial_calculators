import Link from "next/link";

export default function CalculatorHeader({ calculator }) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/calculators" className="font-semibold text-emerald-700 hover:text-emerald-800">
            Calculators
          </Link>
          <span>/</span>
          <span>{calculator.title}</span>
        </nav>
        <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-end">
          <div>
            <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
              {calculator.category}
            </span>
            <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              {calculator.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{calculator.shortDescription}</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4 shadow-sm">
            <p className="text-sm font-bold text-emerald-950">Trusted planning format</p>
            <p className="mt-1 text-sm leading-6 text-emerald-900">
              Live inputs, clear formulas, visual charts, FAQs, and plain-English guidance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
