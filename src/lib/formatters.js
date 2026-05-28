export const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const numberFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 2,
});

export function inr(value) {
  return currencyFormatter.format(Number.isFinite(value) ? value : 0);
}

export function compactInr(value) {
  const safeValue = Number.isFinite(value) ? value : 0;

  if (Math.abs(safeValue) >= 10000000) {
    return `${numberFormatter.format(safeValue / 10000000)} Cr`;
  }

  if (Math.abs(safeValue) >= 100000) {
    return `${numberFormatter.format(safeValue / 100000)} L`;
  }

  return inr(safeValue);
}

export function percent(value) {
  return `${numberFormatter.format(Number.isFinite(value) ? value : 0)}%`;
}

export function plainNumber(value) {
  return numberFormatter.format(Number.isFinite(value) ? value : 0);
}
