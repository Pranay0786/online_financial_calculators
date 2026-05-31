"use client";

import { sanitizeValue } from "@/lib/financeMath";
import NumberInput from "./NumberInput";

export default function SliderInput({ input, value, onChange }) {
  const displayValue = Number.isFinite(value) ? value : input.defaultValue;

  function update(nextValue) {
    onChange(input.key, sanitizeValue(nextValue, input));
  }

  return (
    <label className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:bg-[#f8f8f8] focus-within:border-[#166534] focus-within:ring-4 focus-within:ring-[#166534]/10">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="block text-sm font-semibold text-slate-800">{input.label}</span>
          {input.help ? <span className="mt-1 block text-xs leading-5 text-slate-500">{input.help}</span> : null}
        </div>
        <NumberInput input={input} value={displayValue} onChange={update} />
      </div>
      <input
        type="range"
        min={input.min}
        max={input.max}
        step={input.step}
        value={displayValue}
        onChange={(event) => update(event.target.value)}
        className="calculator-range"
      />
      <div className="flex justify-between text-xs text-slate-400">
        <span>{input.min}</span>
        <span>{input.max}</span>
      </div>
    </label>
  );
}
