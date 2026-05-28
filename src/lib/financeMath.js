export const monthlyRate = (annualRate) => annualRate / 12 / 100;

export function sanitizeValue(value, input) {
  const numeric = Number(value);
  const fallback = Number(input.defaultValue) || 0;
  const min = Number.isFinite(input.min) ? input.min : -Infinity;
  const max = Number.isFinite(input.max) ? input.max : Infinity;

  if (!Number.isFinite(numeric)) return fallback;
  return Math.min(max, Math.max(min, numeric));
}

export function sipFutureValue(payment, annualRate, months, beginning = true) {
  const r = monthlyRate(annualRate);
  if (months <= 0) return 0;
  if (r === 0) return payment * months;

  const value = payment * (((1 + r) ** months - 1) / r);
  return beginning ? value * (1 + r) : value;
}

export function emi(principal, annualRate, months) {
  const r = monthlyRate(annualRate);
  if (months <= 0) return 0;
  if (r === 0) return principal / months;
  return (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
}

export function compound(principal, rate, years, frequency = 1) {
  if (frequency <= 0) return principal;
  return principal * (1 + rate / 100 / frequency) ** (frequency * years);
}

export function futureSeries(monthly, rate, years, current = 0) {
  const rows = [];
  let invested = current;
  let value = current;
  const r = monthlyRate(rate);

  for (let year = 1; year <= years; year += 1) {
    for (let month = 1; month <= 12; month += 1) {
      invested += monthly;
      value = (value + monthly) * (1 + r);
    }

    rows.push({
      label: `Year ${year}`,
      invested,
      returns: Math.max(0, value - invested),
      value,
    });
  }

  return rows;
}

export function taxableNewRegime(income) {
  const slabs = [
    [400000, 0],
    [400000, 0.05],
    [400000, 0.1],
    [400000, 0.15],
    [400000, 0.2],
    [400000, 0.25],
    [Infinity, 0.3],
  ];

  let remaining = Math.max(0, income);
  let tax = 0;

  for (const [limit, rate] of slabs) {
    const slabAmount = Math.min(remaining, limit);
    tax += slabAmount * rate;
    remaining -= slabAmount;
    if (remaining <= 0) break;
  }

  if (income <= 1200000) tax = 0;
  return tax * 1.04;
}

export function taxableOldRegime(income) {
  const slabs = [
    [250000, 0],
    [250000, 0.05],
    [500000, 0.2],
    [Infinity, 0.3],
  ];

  let remaining = Math.max(0, income);
  let tax = 0;

  for (const [limit, rate] of slabs) {
    const slabAmount = Math.min(remaining, limit);
    tax += slabAmount * rate;
    remaining -= slabAmount;
    if (remaining <= 0) break;
  }

  if (income <= 500000) tax = 0;
  return tax * 1.04;
}

export function xirr(cashflows) {
  function npv(rate) {
    const start = cashflows[0].day;
    return cashflows.reduce((total, flow) => {
      const years = (flow.day - start) / 365;
      return total + flow.amount / (1 + rate) ** years;
    }, 0);
  }

  let low = -0.99;
  let high = 10;

  for (let i = 0; i < 100; i += 1) {
    const mid = (low + high) / 2;
    const value = npv(mid);
    if (Math.abs(value) < 0.00001) return mid * 100;
    if (value > 0) low = mid;
    else high = mid;
  }

  return ((low + high) / 2) * 100;
}
