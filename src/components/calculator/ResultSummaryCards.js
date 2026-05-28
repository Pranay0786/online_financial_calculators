const toneStyles = {
  default: "border-slate-200 bg-white text-slate-900",
  highlight: "border-emerald-200 bg-emerald-50 text-emerald-950",
  positive: "border-sky-200 bg-sky-50 text-sky-950",
  danger: "border-rose-200 bg-rose-50 text-rose-950",
};

export default function ResultSummaryCards({ summary }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {summary.map((item) => (
        <div key={item.label} className={`rounded-lg border p-4 shadow-sm ${toneStyles[item.tone] || toneStyles.default}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] opacity-70">{item.label}</p>
          <p className="mt-2 break-words text-2xl font-bold leading-tight">{item.formatted}</p>
        </div>
      ))}
    </div>
  );
}
