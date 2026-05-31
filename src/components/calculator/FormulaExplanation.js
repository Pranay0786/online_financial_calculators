export default function FormulaExplanation({ calculator }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:bg-[#f8f8f8]">
      <h2 className="text-xl font-bold text-slate-950">Formula explained in simple language</h2>
      <p className="mt-3 rounded-lg bg-slate-50 p-4 text-sm leading-7 text-slate-700">
        {calculator.education.formula}
      </p>
    </div>
  );
}
