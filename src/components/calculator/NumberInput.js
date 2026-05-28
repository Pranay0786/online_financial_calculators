"use client";

export default function NumberInput({ input, value, onChange }) {
  return (
    <div className="flex h-11 min-w-36 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-600/10">
      {input.prefix ? (
        <span className="flex items-center border-r border-slate-200 px-2 text-xs font-bold text-slate-500">
          {input.prefix}
        </span>
      ) : null}
      <input
        type="number"
        min={input.min}
        max={input.max}
        step={input.step}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-w-0 flex-1 bg-transparent px-3 text-right text-sm font-bold text-slate-950 outline-none"
      />
      {input.suffix && input.suffix !== "INR" ? (
        <span className="flex items-center border-l border-slate-200 px-2 text-xs font-bold text-slate-500">
          {input.suffix}
        </span>
      ) : null}
    </div>
  );
}
