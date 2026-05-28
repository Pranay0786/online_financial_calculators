import Link from "next/link";
import { calculatorPath } from "@/lib/helpers/seo";

export default function RelatedCalculators({ calculators }) {
  return (
    <div className="grid gap-2">
      {calculators.map((item) => (
        <Link
          key={item.slug}
          href={calculatorPath(item)}
          className="rounded-xl border border-slate-100 bg-slate-50 p-3 transition hover:border-emerald-200 hover:bg-emerald-50"
        >
          <span className="block text-sm font-bold text-slate-900">{item.title}</span>
          <span className="mt-1 line-clamp-2 block text-xs leading-5 text-slate-500">{item.shortDescription}</span>
        </Link>
      ))}
    </div>
  );
}
