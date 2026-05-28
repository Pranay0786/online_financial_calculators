import { sanitizeValue } from "@/lib/formulas";

export function getInitialValues(calculator) {
  return Object.fromEntries(calculator.inputs.map((item) => [item.key, item.defaultValue]));
}

export function updateCalculatorValue(calculator, values, key, nextValue) {
  const input = calculator.inputs.find((item) => item.key === key);

  return {
    ...values,
    [key]: sanitizeValue(nextValue, input),
  };
}
