"use client";

import { useEffect, useRef, useState } from "react";
import { sanitizeValue } from "@/lib/financeMath";

export default function NumberInput({ input, value, onChange }) {
  const [draftValue, setDraftValue] = useState("");
  const previousValueRef = useRef(value);
  const localValueRef = useRef(null);

  useEffect(() => {
    if (localValueRef.current === value) {
      localValueRef.current = null;
    } else if (previousValueRef.current !== value) {
      setDraftValue("");
    }

    previousValueRef.current = value;
  }, [value]);

  function handleChange(event) {
    const nextValue = event.target.value;
    setDraftValue(nextValue);

    if (nextValue === "") {
      localValueRef.current = null;
      return;
    }

    localValueRef.current = sanitizeValue(nextValue, input);
    onChange(nextValue);
  }

  return (
    <div className="flex h-11 min-w-36 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 focus-within:border-[#166534] focus-within:ring-4 focus-within:ring-[#166534]/10">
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
        value={draftValue}
        placeholder={String(value)}
        onChange={handleChange}
        className="min-w-0 flex-1 bg-transparent px-3 text-right text-sm font-bold text-slate-950 outline-none placeholder:text-slate-400"
      />
      {input.suffix && input.suffix !== "INR" ? (
        <span className="flex items-center border-l border-slate-200 px-2 text-xs font-bold text-slate-500">
          {input.suffix}
        </span>
      ) : null}
    </div>
  );
}
