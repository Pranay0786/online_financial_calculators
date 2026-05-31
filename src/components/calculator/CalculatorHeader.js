import Link from "next/link";

export default function CalculatorHeader({ calculator }) {
  return (
    <section className="border-b border-[#E0C0FF] bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="font-semibold text-[#166534] hover:text-[#04b488]">
            Home
          </Link>
          <span>/</span>
          <Link href="/calculators" className="font-semibold text-[#166534] hover:text-[#04b488]">
            Calculators
          </Link>
          <span>/</span>
          <span>{calculator.title}</span>
        </nav>
        <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-end">
          <div>
            <span className="inline-flex rounded-full bg-[#E0C0FF]/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#503468]">
              {calculator.category}
            </span>
            <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              {calculator.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{calculator.shortDescription}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#04b488]/40 hover:bg-[#f8f8f8]">
            <p className="text-sm font-bold text-slate-950">Trusted planning format</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Live inputs, clear formulas, visual charts, FAQs, and plain-English guidance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
