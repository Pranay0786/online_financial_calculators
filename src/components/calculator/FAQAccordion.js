"use client";

import { useState } from "react";

export default function FAQAccordion({ faqs }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 p-5">
        <h2 className="text-xl font-bold text-slate-950">Frequently asked questions</h2>
      </div>
      <div className="divide-y divide-slate-100">
        {faqs.map((item, index) => (
          <div key={item.q}>
            <button
              onClick={() => setOpen(open === index ? -1 : index)}
              aria-expanded={open === index}
              aria-controls={`faq-answer-${index}`}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#f8f8f8]"
            >
              <span className="font-semibold text-slate-800">{item.q}</span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E0C0FF]/40 text-lg font-bold text-[#503468]">
                {open === index ? "-" : "+"}
              </span>
            </button>
            <p
              id={`faq-answer-${index}`}
              hidden={open !== index}
              className="px-5 pb-5 text-sm leading-6 text-slate-600"
            >
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
