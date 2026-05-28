"use client";

import SliderInput from "./SliderInput";

export default function CalculatorControls({ calculator, values, onChange }) {
  return (
    <div className="grid gap-4">
      {calculator.inputs.map((item) => (
        <SliderInput key={item.key} input={item} value={values[item.key]} onChange={onChange} />
      ))}
    </div>
  );
}
