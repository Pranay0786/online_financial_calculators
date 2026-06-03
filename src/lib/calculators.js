import { compactInr, inr, percent, plainNumber } from "./formatters";
import { calculatorSeoContent } from "./calculator-seo-content";
import { canonicalSlug, legacySlug } from "./helpers/seo";
import {
  compound,
  emi,
  futureSeries,
  monthlyRate,
  sipFutureValue,
  taxableNewRegime,
  taxableOldRegime,
  xirr,
} from "./financeMath";

const palette = {
  primary: "#157565",
  secondary: "#F5A42D",
  accent: "#503468",
  danger: "#E76F51",
  neutral: "#64748b",
};

function input(key, label, defaultValue, min, max, step, suffix, help = "") {
  const prefix = suffix === "INR" ? "Rs." : "";
  return { key, label, defaultValue, min, max, step, suffix, prefix, help };
}

function summary(label, value, formatted, tone = "default") {
  return { label, value, formatted, tone };
}

function donut(items) {
  return { type: "donut", items };
}

function bar(items) {
  return { type: "bar", items };
}

function line(items, keys = ["value"]) {
  return { type: "line", items, keys };
}

function readableList(items) {
  const cleanItems = items.filter(Boolean);

  if (cleanItems.length <= 1) return cleanItems[0] || "";
  if (cleanItems.length === 2) return `${cleanItems[0]} and ${cleanItems[1]}`;

  return `${cleanItems.slice(0, -1).join(", ")}, and ${cleanItems.at(-1)}`;
}

function categoryUseCase(category, title) {
  const useCases = {
    Investing: `Use it before starting, increasing, pausing, or comparing an investment plan so the expected growth is visible before you commit.`,
    Loans: `Use it before applying for a loan, changing tenure, making a prepayment, or comparing lenders so the monthly impact is easy to understand.`,
    Savings: `Use it when comparing safe saving options, compounding periods, and tenures so the final maturity value is easier to estimate.`,
    Tax: `Use it before filing, invoicing, or planning deductions so you can see how tax changes the final amount.`,
    Salary: `Use it when reviewing salary, benefits, employer contributions, or statutory payments so take-home and long-term values are clearer.`,
    Planning: `Use it when planning goals, retirement, inflation-adjusted needs, or major money decisions so your assumptions stay practical.`,
    Business: `Use it before pricing, selling, or planning costs so revenue, margin, and break-even numbers are easy to compare.`,
    Trading: `Use it before placing or reviewing a trade so charges, taxes, and net results are visible in one place.`,
    Retirement: `Use it when estimating retirement income, pension needs, or long-term contributions so future cash flow feels less abstract.`,
  };

  return useCases[category] || `Use the ${title.toLowerCase()} to compare realistic scenarios before making a financial decision.`;
}

function education(config) {
  const title = config.title;
  const inputLabels = config.inputs?.map((item) => item.label) || [];
  const topInputs = readableList(inputLabels.slice(0, 4));
  const simpleUse = config.shortDescription;
  const formula = config.formula || "The calculator applies the standard financial formula for the selected inputs and shows the resulting value, cost, return, tax, or repayment estimate.";
  const example = config.example || `For example, enter realistic values for ${topInputs || "the key fields"} and compare how the result changes when the rate, amount, or time period changes.`;
  const note = config.note || "Use this as an educational estimate. Confirm exact figures with the relevant bank, fund house, employer, tax professional, product provider, or official source.";

  return {
    what: `${title} helps you ${simpleUse.charAt(0).toLowerCase()}${simpleUse.slice(1)} The page keeps the important assumptions, result cards, visual chart, formula, and FAQs together so beginners can understand the number instead of only seeing an output.`,
    who: `This ${config.category.toLowerCase()} calculator is useful for beginners, families, salaried professionals, investors, borrowers, and small business owners who want a quick planning estimate before using a spreadsheet or speaking with an adviser.`,
    formula,
    example,
    why: `A ${title.toLowerCase()} gives you a quick planning range before you commit money, borrow, invest, file taxes, compare products, or discuss the decision with a professional.`,
    how: `Enter ${topInputs || "the main values"}. The calculator validates the numbers, applies the relevant formula, and updates the result summary, chart, trend, and breakdown instantly.`,
    stepExample: `Step 1: enter ${inputLabels[0] || "the amount"}. Step 2: adjust ${inputLabels[1] || "the rate"}. Step 3: review ${inputLabels[2] || "the time period"}. Step 4: compare the result cards, visual chart, formula, and related calculators.`,
    useCase: categoryUseCase(config.category, title),
    notes: note,
    limitations: [
      "The result is an estimate, not a guarantee or official quote.",
      "Real products may use different dates, compounding rules, fees, taxes, rounding, eligibility rules, or penalties.",
      "Market-linked returns can be higher or lower than the assumption used here.",
    ],
    mistakes: [
      `Entering unrealistic values for ${topInputs || "the main assumptions"}.`,
      "Ignoring taxes, fees, charges, exit loads, insurance, penalties, or product-specific conditions.",
      "Planning with only one perfect scenario instead of checking a conservative range.",
    ],
    proTips: [
      `Save or revisit the ${title.toLowerCase()} whenever your income, rate, tenure, contribution, or goal changes.`,
      "Keep a margin of safety for rates, inflation, and cash-flow changes.",
      "Use official documents or adviser guidance before making a final decision.",
    ],
    benefits: [
      `It turns ${topInputs || "financial assumptions"} into an easy-to-read estimate.`,
      "It helps beginners test different assumptions without a spreadsheet.",
      "It shows the result, chart, formula, and explanation on the same page.",
      "It encourages comparing conservative, expected, and optimistic scenarios.",
    ],
    simpleUse,
  };
}

function faqs(config) {
  const title = config.title;
  const inputLabels = config.inputs?.map((item) => item.label) || [];
  const topInputs = readableList(inputLabels.slice(0, 3));

  return [
    {
      q: `What does the ${title} calculate?`,
      a: `It estimates the main result for ${title.toLowerCase()} using the values you enter${topInputs ? `, such as ${topInputs}` : ""}. The exact output depends on the formula and assumptions for this calculator.`,
    },
    {
      q: `Is the ${title} result guaranteed?`,
      a: "No. The result is an estimate based on the formula and assumptions. Market returns, tax rules, bank rates, fees, charges, and personal eligibility can change the final outcome.",
    },
    {
      q: `How do I use this ${title.toLowerCase()}?`,
      a: `Start with realistic values for ${topInputs || "the main inputs"}, then change one assumption at a time. The summary cards and chart update immediately so you can compare scenarios.`,
    },
    {
      q: "Can I use both the slider and the input box?",
      a: "Yes. The slider and manual input stay connected, so you can drag for quick exploration or type exact values for precision.",
    },
    {
      q: "How should beginners use this result?",
      a: "Start with realistic values, then test a lower-return or higher-cost case. The comparison helps you understand the range instead of relying on one perfect number.",
    },
    {
      q: `Why can the final ${config.category.toLowerCase()} result differ in real life?`,
      a: "Real-world products may include charges, compounding rules, dates, rounding, exemptions, penalties, and eligibility conditions that a general calculator cannot fully capture.",
    },
    {
      q: `Can I use this ${title.toLowerCase()} on mobile?`,
      a: "Yes. The page is responsive, and the slider plus input layout is designed to work on both mobile and desktop screens.",
    },
  ];
}

function buildSeoTitle(config) {
  return `${config.title} - Free Online Calculator`;
}

function buildSeoDescription(config) {
  return `Use this free ${config.title}. ${config.shortDescription} See charts, formula, examples, FAQs, and related financial calculators.`;
}

function buildKeywords(config, seoSlug) {
  const base = legacySlug(seoSlug);
  return Array.from(new Set([
    config.title.toLowerCase(),
    seoSlug.replace(/-/g, " "),
    base.replace(/-/g, " "),
    `online ${config.title.toLowerCase()}`,
    `free ${config.title.toLowerCase()}`,
    `${config.category.toLowerCase()} calculator`,
    ...(config.inputs || []).map((item) => `${item.label.toLowerCase()} calculator`),
  ]));
}

function createCalculator(config) {
  const content = calculatorSeoContent[config.slug] || {};
  const seoOverrides = content.seo || {};
  const configKeywords = config.seo?.keywords || [];
  const contentKeywords = seoOverrides.keywords || [];
  const seoSlug = config.canonicalSlug || canonicalSlug(config.slug);
  const keywordList = Array.from(new Set([
    ...buildKeywords(config, seoSlug),
    ...configKeywords,
    ...contentKeywords,
  ]));

  return {
    badge: "Live calculator",
    related: [],
    chartType: "auto",
    ...config,
    schema: content.schema || config.schema,
    canonicalSlug: seoSlug,
    aliases: Array.from(new Set([config.slug, legacySlug(seoSlug), ...(config.aliases || [])])).filter(Boolean),
    seo: {
      title: buildSeoTitle(config),
      description: buildSeoDescription(config),
      ...(config.seo || {}),
      ...seoOverrides,
      keywords: keywordList,
    },
    education: {
      ...education(config),
      ...(config.education || {}),
      ...(content.education || {}),
    },
    faqs: content.faqs || config.faqs || faqs(config),
  };
}

const coreCalculators = [
  createCalculator({
    slug: "sip",
    title: "SIP Calculator",
    category: "Investing",
    shortDescription: "Estimate mutual fund SIP maturity value, invested amount, and returns.",
    inputs: [
      input("monthly", "Monthly SIP", 10000, 500, 500000, 500, "INR"),
      input("rate", "Expected annual return", 12, 1, 30, 0.1, "%"),
      input("years", "Investment period", 10, 1, 40, 1, "years"),
    ],
    calculate: ({ monthly, rate, years }) => {
      const months = years * 12;
      const invested = monthly * months;
      const value = sipFutureValue(monthly, rate, months);
      return {
        summary: [
          summary("Estimated value", value, inr(value), "highlight"),
          summary("Invested amount", invested, inr(invested)),
          summary("Estimated returns", value - invested, inr(value - invested), "positive"),
        ],
        chart: donut([
          { label: "Invested", value: invested, color: palette.primary },
          { label: "Returns", value: Math.max(0, value - invested), color: palette.secondary },
        ]),
        trend: line(futureSeries(monthly, rate, years), ["invested", "value"]),
        breakdown: [
          ["Monthly investment", inr(monthly)],
          ["Total months", plainNumber(months)],
          ["Expected return", percent(rate)],
        ],
      };
    },
    formula: "Future value = monthly SIP x [((1 + monthly return)^months - 1) / monthly return] x (1 + monthly return).",
    example: "If you invest ₹10,000 monthly for 10 years at 12%, the calculator shows the estimated final value and how much is from returns.",
    related: ["lumpsum", "goal-sip", "mutual-fund-returns", "swp"],
  }),
  createCalculator({
    slug: "lumpsum",
    title: "Lumpsum Calculator",
    category: "Investing",
    shortDescription: "Estimate growth of a one-time investment over a chosen period.",
    inputs: [
      input("principal", "One-time investment", 100000, 1000, 10000000, 1000, "INR"),
      input("rate", "Expected annual return", 12, 1, 30, 0.1, "%"),
      input("years", "Investment period", 10, 1, 40, 1, "years"),
    ],
    calculate: ({ principal, rate, years }) => {
      const value = compound(principal, rate, years, 1);
      return {
        summary: [
          summary("Estimated value", value, inr(value), "highlight"),
          summary("Invested amount", principal, inr(principal)),
          summary("Estimated returns", value - principal, inr(value - principal), "positive"),
        ],
        chart: donut([
          { label: "Invested", value: principal, color: palette.primary },
          { label: "Returns", value: Math.max(0, value - principal), color: palette.secondary },
        ]),
        trend: line(Array.from({ length: years }, (_, index) => {
          const year = index + 1;
          const valueAtYear = compound(principal, rate, year, 1);
          return { label: `Year ${year}`, invested: principal, value: valueAtYear };
        }), ["invested", "value"]),
        breakdown: [["Annual return", percent(rate)], ["Investment period", `${years} years`]],
      };
    },
    related: ["sip", "mutual-fund-returns", "cagr", "rate-of-return"],
  }),
  createCalculator({
    slug: "swp",
    title: "SWP Calculator",
    category: "Investing",
    shortDescription: "Estimate how long a corpus may support monthly withdrawals.",
    inputs: [
      input("corpus", "Starting corpus", 5000000, 100000, 100000000, 50000, "INR"),
      input("withdrawal", "Monthly withdrawal", 40000, 1000, 500000, 1000, "INR"),
      input("rate", "Expected annual return", 8, 0, 20, 0.1, "%"),
      input("years", "Withdrawal period", 15, 1, 40, 1, "years"),
    ],
    calculate: ({ corpus, withdrawal, rate, years }) => {
      let balance = corpus;
      const rows = [];
      for (let year = 1; year <= years; year += 1) {
        for (let month = 1; month <= 12; month += 1) balance = balance * (1 + monthlyRate(rate)) - withdrawal;
        rows.push({ label: `Year ${year}`, value: Math.max(0, balance) });
      }
      return {
        summary: [
          summary("Ending balance", balance, inr(balance), balance >= 0 ? "highlight" : "danger"),
          summary("Total withdrawn", withdrawal * years * 12, inr(withdrawal * years * 12)),
          summary("Monthly withdrawal", withdrawal, inr(withdrawal)),
        ],
        chart: donut([
          { label: "Withdrawn", value: withdrawal * years * 12, color: palette.secondary },
          { label: "Remaining", value: Math.max(0, balance), color: palette.primary },
        ]),
        trend: line(rows),
        breakdown: [["Corpus status", balance >= 0 ? "Corpus survives" : "Corpus may run out"], ["Expected return", percent(rate)]],
      };
    },
    related: ["sip", "annual-retirement-income", "retirement", "lumpsum"],
  }),
  createCalculator({
    slug: "emi",
    title: "EMI Calculator",
    category: "Loans",
    shortDescription: "Calculate loan EMI, total interest, and total repayment.",
    inputs: [
      input("principal", "Loan amount", 2500000, 10000, 100000000, 10000, "INR"),
      input("rate", "Interest rate", 8.5, 1, 25, 0.1, "%"),
      input("years", "Loan tenure", 20, 1, 30, 1, "years"),
    ],
    calculate: ({ principal, rate, years }) => {
      const months = years * 12;
      const payment = emi(principal, rate, months);
      const total = payment * months;
      return {
        summary: [
          summary("Monthly EMI", payment, inr(payment), "highlight"),
          summary("Total interest", total - principal, inr(total - principal), "danger"),
          summary("Total payment", total, inr(total)),
        ],
        chart: donut([
          { label: "Principal", value: principal, color: palette.primary },
          { label: "Interest", value: Math.max(0, total - principal), color: palette.danger },
        ]),
        trend: bar([
          { label: "Principal", value: principal, color: palette.primary },
          { label: "Interest", value: Math.max(0, total - principal), color: palette.danger },
        ]),
        breakdown: [["Loan tenure", `${months} months`], ["Interest rate", percent(rate)]],
      };
    },
    related: ["loan-prepayment", "rent-vs-buy", "break-even", "tax"],
  }),
  createCalculator({
    slug: "fd",
    title: "FD Calculator",
    category: "Savings",
    shortDescription: "Estimate fixed deposit maturity value and interest.",
    inputs: [
      input("principal", "Deposit amount", 200000, 1000, 10000000, 1000, "INR"),
      input("rate", "Interest rate", 7, 1, 15, 0.1, "%"),
      input("years", "Tenure", 3, 1, 10, 1, "years"),
      input("frequency", "Compounds per year", 4, 1, 12, 1, "x"),
    ],
    calculate: ({ principal, rate, years, frequency }) => {
      const value = compound(principal, rate, years, frequency);
      return {
        summary: [
          summary("Maturity amount", value, inr(value), "highlight"),
          summary("Deposit amount", principal, inr(principal)),
          summary("Interest earned", value - principal, inr(value - principal), "positive"),
        ],
        chart: donut([
          { label: "Deposit", value: principal, color: palette.primary },
          { label: "Interest", value: Math.max(0, value - principal), color: palette.secondary },
        ]),
        trend: line(Array.from({ length: years }, (_, index) => {
          const year = index + 1;
          return { label: `Year ${year}`, invested: principal, value: compound(principal, rate, year, frequency) };
        }), ["invested", "value"]),
        breakdown: [["Compounding", `${frequency} times per year`], ["Interest rate", percent(rate)]],
      };
    },
    related: ["rd", "fd-rd", "ppf", "compound-interest"],
  }),
  createCalculator({
    slug: "rd",
    title: "RD Calculator",
    category: "Savings",
    shortDescription: "Estimate recurring deposit maturity from monthly savings.",
    inputs: [
      input("monthly", "Monthly deposit", 10000, 500, 500000, 500, "INR"),
      input("rate", "Interest rate", 7, 1, 15, 0.1, "%"),
      input("years", "Tenure", 5, 1, 10, 1, "years"),
    ],
    calculate: ({ monthly, rate, years }) => {
      const months = years * 12;
      const invested = monthly * months;
      const value = sipFutureValue(monthly, rate, months, false);
      return {
        summary: [
          summary("Maturity amount", value, inr(value), "highlight"),
          summary("Total deposits", invested, inr(invested)),
          summary("Interest earned", value - invested, inr(value - invested), "positive"),
        ],
        chart: donut([
          { label: "Deposits", value: invested, color: palette.primary },
          { label: "Interest", value: Math.max(0, value - invested), color: palette.secondary },
        ]),
        trend: line(futureSeries(monthly, rate, years), ["invested", "value"]),
        breakdown: [["Total months", plainNumber(months)], ["Interest rate", percent(rate)]],
      };
    },
    related: ["fd", "fd-rd", "ppf", "sip"],
  }),
  createCalculator({
    slug: "ppf",
    title: "PPF Calculator",
    category: "Savings",
    shortDescription: "Project Public Provident Fund maturity value.",
    inputs: [
      input("annual", "Annual contribution", 150000, 500, 150000, 500, "INR"),
      input("rate", "PPF interest rate", 7.1, 1, 12, 0.1, "%"),
      input("years", "Tenure", 15, 15, 35, 1, "years"),
    ],
    calculate: ({ annual, rate, years }) => {
      let balance = 0;
      const rows = [];
      for (let year = 1; year <= years; year += 1) {
        balance = (balance + annual) * (1 + rate / 100);
        rows.push({ label: `Year ${year}`, invested: annual * year, value: balance });
      }
      const invested = annual * years;
      return {
        summary: [
          summary("Maturity amount", balance, inr(balance), "highlight"),
          summary("Total deposits", invested, inr(invested)),
          summary("Interest earned", balance - invested, inr(balance - invested), "positive"),
        ],
        chart: donut([
          { label: "Deposits", value: invested, color: palette.primary },
          { label: "Interest", value: Math.max(0, balance - invested), color: palette.secondary },
        ]),
        trend: line(rows, ["invested", "value"]),
        breakdown: [["Minimum tenure", "15 years"], ["Annual rate", percent(rate)]],
      };
    },
    related: ["fd", "rd", "epf", "goal-sip"],
  }),
  createCalculator({
    slug: "epf",
    aliases: ["pf"],
    title: "EPF Calculator",
    category: "Salary",
    shortDescription: "Estimate Employee Provident Fund accumulation.",
    inputs: [
      input("basic", "Monthly basic wage", 50000, 1000, 500000, 1000, "INR"),
      input("employeePct", "Employee contribution", 12, 1, 30, 0.5, "%"),
      input("employerPct", "Employer contribution", 12, 1, 30, 0.5, "%"),
      input("rate", "Annual EPF interest", 8.25, 1, 15, 0.05, "%"),
      input("years", "Contribution period", 20, 1, 40, 1, "years"),
    ],
    calculate: ({ basic, employeePct, employerPct, rate, years }) => {
      const monthly = basic * (employeePct + employerPct) / 100;
      const invested = monthly * years * 12;
      const value = sipFutureValue(monthly, rate, years * 12);
      return {
        summary: [
          summary("Estimated EPF corpus", value, inr(value), "highlight"),
          summary("Total contributions", invested, inr(invested)),
          summary("Interest earned", value - invested, inr(value - invested), "positive"),
        ],
        chart: donut([
          { label: "Contributions", value: invested, color: palette.primary },
          { label: "Interest", value: Math.max(0, value - invested), color: palette.secondary },
        ]),
        trend: line(futureSeries(monthly, rate, years), ["invested", "value"]),
        breakdown: [["Monthly contribution", inr(monthly)], ["Interest rate", percent(rate)]],
      };
    },
    related: ["salary", "ppf", "gratuity", "retirement"],
  }),
  createCalculator({
    slug: "mutual-fund-returns",
    canonicalSlug: "mutual-fund-calculator",
    aliases: ["mutual-fund-returns-calculator"],
    title: "Mutual Fund Calculator",
    category: "Investing",
    shortDescription: "Compare total mutual fund returns for SIP and one-time investment.",
    inputs: [
      input("monthly", "Monthly SIP", 10000, 0, 500000, 500, "INR"),
      input("lumpsum", "One-time investment", 100000, 0, 10000000, 1000, "INR"),
      input("rate", "Expected annual return", 12, 1, 30, 0.1, "%"),
      input("years", "Holding period", 10, 1, 40, 1, "years"),
    ],
    calculate: ({ monthly, lumpsum, rate, years }) => {
      const sipValue = sipFutureValue(monthly, rate, years * 12);
      const lumpValue = compound(lumpsum, rate, years, 1);
      const invested = monthly * years * 12 + lumpsum;
      const value = sipValue + lumpValue;
      return {
        summary: [
          summary("Estimated value", value, inr(value), "highlight"),
          summary("Invested amount", invested, inr(invested)),
          summary("Estimated returns", value - invested, inr(value - invested), "positive"),
        ],
        chart: bar([
          { label: "SIP value", value: sipValue, color: palette.primary },
          { label: "Lumpsum value", value: lumpValue, color: palette.accent },
          { label: "Returns", value: Math.max(0, value - invested), color: palette.secondary },
        ]),
        trend: line(futureSeries(monthly, rate, years, lumpsum), ["invested", "value"]),
        breakdown: [["SIP value", inr(sipValue)], ["Lumpsum value", inr(lumpValue)]],
      };
    },
    related: ["sip", "lumpsum", "cagr", "xirr"],
  }),
  createCalculator({
    slug: "income-tax",
    title: "Income Tax Calculator",
    category: "Tax",
    shortDescription: "Estimate India income tax under old and new regimes.",
    inputs: [
      input("gross", "Gross annual income", 1600000, 0, 100000000, 10000, "INR"),
      input("standard", "New regime standard deduction", 75000, 0, 100000, 1000, "INR"),
      input("deductions", "Old regime deductions", 150000, 0, 1000000, 1000, "INR"),
    ],
    calculate: ({ gross, standard, deductions }) => {
      const newIncome = Math.max(0, gross - standard);
      const oldIncome = Math.max(0, gross - 50000 - deductions);
      const newTax = taxableNewRegime(newIncome);
      const oldTax = taxableOldRegime(oldIncome);
      return {
        summary: [
          summary("New regime tax", newTax, inr(newTax), newTax <= oldTax ? "highlight" : "default"),
          summary("Old regime tax", oldTax, inr(oldTax), oldTax < newTax ? "highlight" : "default"),
          summary("Lower option", Math.min(newTax, oldTax), newTax <= oldTax ? "New regime" : "Old regime", "positive"),
        ],
        chart: bar([
          { label: "New regime", value: newTax, color: palette.primary },
          { label: "Old regime", value: oldTax, color: palette.accent },
        ]),
        breakdown: [["New taxable income", inr(newIncome)], ["Old taxable income", inr(oldIncome)], ["Cess included", "4%"]],
      };
    },
    related: ["tax", "hra", "salary", "gst"],
  }),
  createCalculator({
    slug: "gst",
    title: "GST Calculator",
    category: "Tax",
    shortDescription: "Add or remove GST from a transaction amount.",
    inputs: [
      input("amount", "Amount", 10000, 0, 10000000, 100, "INR"),
      input("rate", "GST rate", 18, 0, 28, 0.25, "%"),
      input("inclusive", "Inclusive amount? 1=yes, 0=no", 0, 0, 1, 1, ""),
    ],
    calculate: ({ amount, rate, inclusive }) => {
      const tax = inclusive >= 1 ? amount - amount / (1 + rate / 100) : amount * rate / 100;
      const base = inclusive >= 1 ? amount - tax : amount;
      const total = inclusive >= 1 ? amount : amount + tax;
      return {
        summary: [
          summary("Invoice total", total, inr(total), "highlight"),
          summary("Base amount", base, inr(base)),
          summary("GST amount", tax, inr(tax), "danger"),
        ],
        chart: donut([
          { label: "Base", value: base, color: palette.primary },
          { label: "GST", value: Math.max(0, tax), color: palette.danger },
        ]),
        breakdown: [["GST rate", percent(rate)], ["Mode", inclusive >= 1 ? "GST-inclusive" : "GST-exclusive"]],
      };
    },
    related: ["tax", "income-tax", "profit-loss", "break-even"],
  }),
  createCalculator({
    slug: "xirr",
    title: "XIRR Calculator",
    category: "Investing",
    shortDescription: "Estimate annualized return for irregular investments and withdrawals.",
    inputs: [
      input("firstInvestment", "Initial investment", 100000, 1000, 10000000, 1000, "INR"),
      input("monthlyInvestment", "Monthly investment", 10000, 0, 500000, 500, "INR"),
      input("currentValue", "Current value", 350000, 1000, 50000000, 1000, "INR"),
      input("months", "Holding period", 18, 1, 120, 1, "months"),
    ],
    calculate: ({ firstInvestment, monthlyInvestment, currentValue, months }) => {
      const flows = [{ day: 0, amount: -firstInvestment }];
      for (let i = 1; i <= months; i += 1) flows.push({ day: i * 30, amount: -monthlyInvestment });
      flows.push({ day: months * 30 + 1, amount: currentValue });
      const invested = firstInvestment + monthlyInvestment * months;
      const rate = xirr(flows);
      return {
        summary: [
          summary("Estimated XIRR", rate, percent(rate), "highlight"),
          summary("Total invested", invested, inr(invested)),
          summary("Absolute gain", currentValue - invested, inr(currentValue - invested), currentValue >= invested ? "positive" : "danger"),
        ],
        chart: bar([
          { label: "Invested", value: invested, color: palette.primary },
          { label: "Current value", value: currentValue, color: palette.accent },
        ]),
        breakdown: [["Cash-flow count", plainNumber(flows.length)], ["Holding period", `${months} months`]],
      };
    },
    related: ["mutual-fund-returns", "cagr", "rate-of-return", "sip"],
  }),
  createCalculator({
    slug: "cagr",
    title: "CAGR Calculator",
    category: "Investing",
    shortDescription: "Calculate annualized growth between two values.",
    inputs: [
      input("initial", "Initial value", 100000, 1, 100000000, 1000, "INR"),
      input("final", "Final value", 250000, 1, 100000000, 1000, "INR"),
      input("years", "Time period", 5, 1, 40, 1, "years"),
    ],
    calculate: ({ initial, final, years }) => {
      const cagr = ((final / initial) ** (1 / years) - 1) * 100;
      return {
        summary: [
          summary("CAGR", cagr, percent(cagr), "highlight"),
          summary("Absolute gain", final - initial, inr(final - initial), final >= initial ? "positive" : "danger"),
          summary("Growth multiple", final / initial, `${plainNumber(final / initial)}x`),
        ],
        chart: bar([
          { label: "Initial", value: initial, color: palette.primary },
          { label: "Final", value: final, color: palette.accent },
        ]),
        breakdown: [["Time period", `${years} years`]],
      };
    },
    related: ["rate-of-return", "xirr", "lumpsum", "mutual-fund-returns"],
  }),
  createCalculator({
    slug: "goal-sip",
    title: "Goal SIP Calculator",
    category: "Planning",
    shortDescription: "Find the monthly SIP needed for a future goal.",
    inputs: [
      input("goal", "Target amount", 5000000, 10000, 100000000, 10000, "INR"),
      input("current", "Current investment", 200000, 0, 10000000, 10000, "INR"),
      input("rate", "Expected annual return", 12, 1, 30, 0.1, "%"),
      input("years", "Time to goal", 10, 1, 40, 1, "years"),
    ],
    calculate: ({ goal, current, rate, years }) => {
      const futureCurrent = compound(current, rate, years, 1);
      const gap = Math.max(0, goal - futureCurrent);
      const monthly = gap / (sipFutureValue(1, rate, years * 12) || 1);
      return {
        summary: [
          summary("Monthly SIP needed", monthly, inr(monthly), "highlight"),
          summary("Future current value", futureCurrent, inr(futureCurrent)),
          summary("Future gap", gap, inr(gap), "danger"),
        ],
        chart: donut([
          { label: "Existing investment", value: Math.min(goal, futureCurrent), color: palette.primary },
          { label: "Goal gap", value: gap, color: palette.danger },
        ]),
        breakdown: [["Target goal", inr(goal)], ["Expected return", percent(rate)]],
      };
    },
    related: ["sip", "retirement", "ppf", "lumpsum"],
  }),
  createCalculator({
    slug: "retirement",
    title: "Retirement Calculator",
    category: "Planning",
    shortDescription: "Estimate retirement corpus and monthly SIP needed.",
    inputs: [
      input("age", "Current age", 30, 18, 70, 1, "years"),
      input("retireAge", "Retirement age", 60, 40, 80, 1, "years"),
      input("expense", "Monthly expense today", 60000, 5000, 1000000, 5000, "INR"),
      input("inflation", "Inflation", 6, 1, 12, 0.1, "%"),
      input("returnRate", "Expected return", 10, 1, 20, 0.1, "%"),
      input("currentCorpus", "Current corpus", 500000, 0, 100000000, 10000, "INR"),
    ],
    calculate: ({ age, retireAge, expense, inflation, returnRate, currentCorpus }) => {
      const years = Math.max(1, retireAge - age);
      const inflatedAnnual = expense * 12 * (1 + inflation / 100) ** years;
      const corpus = inflatedAnnual * 25;
      const futureCurrent = compound(currentCorpus, returnRate, years, 1);
      const gap = Math.max(0, corpus - futureCurrent);
      const monthly = gap / (sipFutureValue(1, returnRate, years * 12) || 1);
      return {
        summary: [
          summary("Required corpus", corpus, inr(corpus), "highlight"),
          summary("Monthly SIP needed", monthly, inr(monthly), "danger"),
          summary("Inflated annual expense", inflatedAnnual, inr(inflatedAnnual)),
        ],
        chart: donut([
          { label: "Future current corpus", value: Math.min(corpus, futureCurrent), color: palette.primary },
          { label: "Gap", value: gap, color: palette.danger },
        ]),
        breakdown: [["Years to retirement", `${years} years`], ["Rule used", "25x inflated annual expense"]],
      };
    },
    related: ["annual-retirement-income", "swp", "epf", "goal-sip"],
  }),
  createCalculator({
    slug: "annual-retirement-income",
    title: "Annual Retirement Income Calculator",
    category: "Planning",
    shortDescription: "Estimate sustainable income from a retirement corpus.",
    inputs: [
      input("corpus", "Retirement corpus", 20000000, 100000, 200000000, 100000, "INR"),
      input("returnRate", "Post-retirement return", 7, 1, 15, 0.1, "%"),
      input("inflation", "Income growth", 5, 0, 12, 0.1, "%"),
      input("years", "Income years", 25, 1, 50, 1, "years"),
    ],
    calculate: ({ corpus, returnRate, inflation, years }) => {
      const realDiscount = (1 + returnRate / 100) / (1 + inflation / 100) - 1;
      const income = realDiscount === 0 ? corpus / years : corpus * realDiscount / (1 - (1 + realDiscount) ** -years);
      return {
        summary: [
          summary("First-year income", income, inr(income), "highlight"),
          summary("Monthly equivalent", income / 12, inr(income / 12)),
          summary("Final-year income", income * (1 + inflation / 100) ** (years - 1), inr(income * (1 + inflation / 100) ** (years - 1))),
        ],
        chart: bar([
          { label: "Annual", value: income, color: palette.primary },
          { label: "Monthly", value: income / 12, color: palette.secondary },
        ]),
        breakdown: [["Corpus", inr(corpus)], ["Income years", `${years} years`]],
      };
    },
    related: ["retirement", "swp", "epf", "sip"],
  }),
  createCalculator({
    slug: "loan-prepayment",
    title: "Loan Prepayment Calculator",
    category: "Loans",
    shortDescription: "Estimate EMI and interest savings from prepaying a loan.",
    inputs: [
      input("outstanding", "Outstanding loan", 3000000, 10000, 100000000, 10000, "INR"),
      input("rate", "Interest rate", 8.5, 1, 25, 0.1, "%"),
      input("years", "Remaining tenure", 15, 1, 30, 1, "years"),
      input("prepay", "Prepayment amount", 300000, 0, 10000000, 10000, "INR"),
    ],
    calculate: ({ outstanding, rate, years, prepay }) => {
      const months = years * 12;
      const oldEmi = emi(outstanding, rate, months);
      const newEmi = emi(Math.max(0, outstanding - prepay), rate, months);
      return {
        summary: [
          summary("Monthly savings", oldEmi - newEmi, inr(oldEmi - newEmi), "highlight"),
          summary("Current EMI", oldEmi, inr(oldEmi)),
          summary("New EMI", newEmi, inr(newEmi), "positive"),
        ],
        chart: bar([
          { label: "Current EMI", value: oldEmi, color: palette.danger },
          { label: "New EMI", value: newEmi, color: palette.primary },
        ]),
        breakdown: [["Estimated interest saved", inr((oldEmi - newEmi) * months)], ["Remaining tenure", `${months} months`]],
      };
    },
    related: ["emi", "rent-vs-buy", "fd", "break-even"],
  }),
  createCalculator({
    slug: "hra",
    title: "HRA Calculator",
    category: "Salary",
    shortDescription: "Estimate House Rent Allowance exemption.",
    inputs: [
      input("basic", "Annual basic + DA", 600000, 0, 10000000, 10000, "INR"),
      input("hra", "Annual HRA received", 240000, 0, 5000000, 10000, "INR"),
      input("rent", "Annual rent paid", 300000, 0, 5000000, 10000, "INR"),
      input("metro", "Metro city? 1=yes, 0=no", 1, 0, 1, 1, ""),
    ],
    calculate: ({ basic, hra, rent, metro }) => {
      const salaryLimit = basic * (metro >= 1 ? 0.5 : 0.4);
      const rentMinus = Math.max(0, rent - basic * 0.1);
      const exempt = Math.min(hra, salaryLimit, rentMinus);
      return {
        summary: [
          summary("HRA exemption", exempt, inr(exempt), "highlight"),
          summary("Taxable HRA", Math.max(0, hra - exempt), inr(Math.max(0, hra - exempt)), "danger"),
          summary("Rent condition", rentMinus, inr(rentMinus)),
        ],
        chart: donut([
          { label: "Exempt", value: exempt, color: palette.primary },
          { label: "Taxable", value: Math.max(0, hra - exempt), color: palette.danger },
        ]),
        breakdown: [["City rule", metro >= 1 ? "50% of salary" : "40% of salary"], ["Salary limit", inr(salaryLimit)]],
      };
    },
    related: ["salary", "income-tax", "tax", "epf"],
  }),
  createCalculator({
    slug: "salary",
    title: "Salary Calculator",
    category: "Salary",
    shortDescription: "Estimate monthly in-hand salary from annual CTC.",
    inputs: [
      input("ctc", "Annual CTC", 1200000, 100000, 100000000, 10000, "INR"),
      input("basicPct", "Basic salary", 40, 10, 80, 1, "%"),
      input("pfPct", "Employee PF", 12, 0, 20, 0.5, "%"),
      input("tax", "Annual tax", 60000, 0, 10000000, 1000, "INR"),
      input("otherDeduction", "Other deductions", 24000, 0, 1000000, 1000, "INR"),
    ],
    calculate: ({ ctc, basicPct, pfPct, tax, otherDeduction }) => {
      const basic = ctc * basicPct / 100;
      const pf = basic * pfPct / 100;
      const net = ctc - pf - tax - otherDeduction;
      return {
        summary: [
          summary("Monthly in-hand", net / 12, inr(net / 12), "highlight"),
          summary("Annual net", net, inr(net), "positive"),
          summary("Total deductions", pf + tax + otherDeduction, inr(pf + tax + otherDeduction), "danger"),
        ],
        chart: donut([
          { label: "Net salary", value: Math.max(0, net), color: palette.primary },
          { label: "Deductions", value: pf + tax + otherDeduction, color: palette.danger },
        ]),
        breakdown: [["Annual basic", inr(basic)], ["Employee PF", inr(pf)]],
      };
    },
    related: ["income-tax", "hra", "epf", "gratuity"],
  }),
  createCalculator({
    slug: "gratuity",
    title: "Gratuity Calculator",
    category: "Salary",
    shortDescription: "Estimate gratuity using the 15/26 formula.",
    inputs: [
      input("lastSalary", "Last drawn basic + DA", 80000, 1000, 1000000, 1000, "INR"),
      input("years", "Completed service", 8, 5, 40, 1, "years"),
      input("cap", "Maximum payable cap", 2000000, 100000, 5000000, 100000, "INR"),
    ],
    calculate: ({ lastSalary, years, cap }) => {
      const amount = lastSalary * 15 / 26 * years;
      return {
        summary: [
          summary("Estimated gratuity", Math.min(amount, cap), inr(Math.min(amount, cap)), "highlight"),
          summary("Before cap", amount, inr(amount)),
          summary("Cap used", cap, inr(cap)),
        ],
        chart: bar([
          { label: "Before cap", value: amount, color: palette.accent },
          { label: "Payable", value: Math.min(amount, cap), color: palette.primary },
        ]),
        breakdown: [["Formula", "Basic + DA x 15/26 x years"], ["Completed service", `${years} years`]],
      };
    },
    related: ["salary", "epf", "retirement", "income-tax"],
  }),
  createCalculator({
    slug: "compound-interest",
    aliases: ["std-compound-interest"],
    title: "Compound Interest Calculator",
    category: "Savings",
    shortDescription: "Calculate growth when interest earns interest.",
    inputs: [
      input("principal", "Principal", 100000, 1000, 10000000, 1000, "INR"),
      input("rate", "Annual interest", 10, 1, 30, 0.1, "%"),
      input("years", "Time", 5, 1, 40, 1, "years"),
      input("frequency", "Compounds per year", 4, 1, 12, 1, "x"),
    ],
    calculate: ({ principal, rate, years, frequency }) => {
      const value = compound(principal, rate, years, frequency);
      return {
        summary: [
          summary("Final amount", value, inr(value), "highlight"),
          summary("Principal", principal, inr(principal)),
          summary("Compound interest", value - principal, inr(value - principal), "positive"),
        ],
        chart: donut([
          { label: "Principal", value: principal, color: palette.primary },
          { label: "Interest", value: Math.max(0, value - principal), color: palette.secondary },
        ]),
        breakdown: [["Formula", "A = P(1 + r/n)^(nt)"], ["Compounding", `${frequency} times per year`]],
      };
    },
    related: ["fd", "lumpsum", "cagr", "rate-of-return"],
  }),
  createCalculator({
    slug: "inflation",
    title: "Inflation Calculator",
    category: "Planning",
    shortDescription: "Estimate future cost of today’s expenses.",
    inputs: [
      input("cost", "Current cost", 100000, 1000, 10000000, 1000, "INR"),
      input("inflation", "Inflation rate", 6, 1, 15, 0.1, "%"),
      input("years", "After", 10, 1, 40, 1, "years"),
    ],
    calculate: ({ cost, inflation, years }) => {
      const future = compound(cost, inflation, years, 1);
      return {
        summary: [
          summary("Future cost", future, inr(future), "highlight"),
          summary("Current cost", cost, inr(cost)),
          summary("Cost increase", future - cost, inr(future - cost), "danger"),
        ],
        chart: bar([
          { label: "Today", value: cost, color: palette.primary },
          { label: "Future", value: future, color: palette.danger },
        ]),
        breakdown: [["Inflation multiplier", `${plainNumber(future / cost)}x`]],
      };
    },
    related: ["retirement", "goal-sip", "annual-retirement-income", "sip"],
  }),
  createCalculator({
    slug: "rent-vs-buy",
    title: "Rent vs Buy Calculator",
    category: "Planning",
    shortDescription: "Compare renting costs with buying a home.",
    inputs: [
      input("homePrice", "Home price", 8000000, 500000, 100000000, 100000, "INR"),
      input("downPayment", "Down payment", 1600000, 0, 50000000, 100000, "INR"),
      input("loanRate", "Loan rate", 8.5, 1, 20, 0.1, "%"),
      input("years", "Loan tenure", 20, 1, 30, 1, "years"),
      input("rent", "Monthly rent", 30000, 1000, 500000, 1000, "INR"),
      input("rentGrowth", "Rent growth", 5, 0, 15, 0.5, "%"),
    ],
    calculate: ({ homePrice, downPayment, loanRate, years, rent, rentGrowth }) => {
      const loan = Math.max(0, homePrice - downPayment);
      const payment = emi(loan, loanRate, years * 12);
      let totalRent = 0;
      for (let y = 0; y < years; y += 1) totalRent += rent * 12 * (1 + rentGrowth / 100) ** y;
      return {
        summary: [
          summary("Buy monthly EMI", payment, inr(payment), "highlight"),
          summary("Total rent paid", totalRent, inr(totalRent)),
          summary("Loan principal", loan, inr(loan)),
        ],
        chart: bar([
          { label: "Down payment", value: downPayment, color: palette.primary },
          { label: "Total rent", value: totalRent, color: palette.secondary },
          { label: "Loan amount", value: loan, color: palette.accent },
        ]),
        breakdown: [["Home price", inr(homePrice)], ["Rent growth", percent(rentGrowth)]],
      };
    },
    related: ["emi", "loan-prepayment", "inflation", "break-even"],
  }),
  createCalculator({
    slug: "profit-loss",
    title: "Profit/Loss Calculator",
    category: "Business",
    shortDescription: "Calculate profit, loss, margin, and return on cost.",
    inputs: [
      input("cost", "Cost price", 1000, 1, 10000000, 10, "INR"),
      input("sale", "Selling price", 1250, 1, 10000000, 10, "INR"),
      input("quantity", "Quantity", 100, 1, 100000, 1, "units"),
    ],
    calculate: ({ cost, sale, quantity }) => {
      const profit = (sale - cost) * quantity;
      return {
        summary: [
          summary(profit >= 0 ? "Profit" : "Loss", profit, inr(Math.abs(profit)), profit >= 0 ? "positive" : "danger"),
          summary("Profit margin", (sale - cost) / sale * 100, percent((sale - cost) / sale * 100)),
          summary("Return on cost", (sale - cost) / cost * 100, percent((sale - cost) / cost * 100)),
        ],
        chart: bar([
          { label: "Cost", value: cost * quantity, color: palette.danger },
          { label: "Sales", value: sale * quantity, color: palette.primary },
        ]),
        breakdown: [["Quantity", plainNumber(quantity)], ["Per-unit difference", inr(sale - cost)]],
      };
    },
    related: ["break-even", "gst", "tax", "rate-of-return"],
  }),
  createCalculator({
    slug: "break-even",
    title: "Break-Even Calculator",
    category: "Business",
    shortDescription: "Find units and revenue needed to cover costs.",
    inputs: [
      input("fixed", "Fixed costs", 500000, 0, 100000000, 10000, "INR"),
      input("price", "Selling price per unit", 1000, 1, 1000000, 10, "INR"),
      input("variable", "Variable cost per unit", 600, 0, 1000000, 10, "INR"),
    ],
    calculate: ({ fixed, price, variable }) => {
      const contribution = price - variable;
      const units = contribution > 0 ? fixed / contribution : 0;
      return {
        summary: [
          summary("Break-even units", units, plainNumber(Math.ceil(units)), "highlight"),
          summary("Break-even sales", units * price, inr(units * price)),
          summary("Contribution/unit", contribution, inr(contribution), contribution > 0 ? "positive" : "danger"),
        ],
        chart: bar([
          { label: "Fixed costs", value: fixed, color: palette.danger },
          { label: "Break-even sales", value: units * price, color: palette.primary },
        ]),
        breakdown: [["Contribution", inr(contribution)]],
      };
    },
    related: ["profit-loss", "gst", "tax", "emi"],
  }),
  createCalculator({
    slug: "tax",
    title: "Tax Calculator",
    category: "Tax",
    shortDescription: "Apply a simple tax percentage to a taxable amount.",
    inputs: [
      input("amount", "Taxable amount", 100000, 0, 100000000, 1000, "INR"),
      input("rate", "Tax rate", 18, 0, 50, 0.25, "%"),
      input("deduction", "Deduction", 0, 0, 10000000, 1000, "INR"),
    ],
    calculate: ({ amount, rate, deduction }) => {
      const taxable = Math.max(0, amount - deduction);
      const tax = taxable * rate / 100;
      return {
        summary: [
          summary("Total with tax", taxable + tax, inr(taxable + tax), "highlight"),
          summary("Taxable amount", taxable, inr(taxable)),
          summary("Tax amount", tax, inr(tax), "danger"),
        ],
        chart: donut([
          { label: "Taxable", value: taxable, color: palette.primary },
          { label: "Tax", value: tax, color: palette.danger },
        ]),
        breakdown: [["Tax rate", percent(rate)]],
      };
    },
    related: ["gst", "income-tax", "hra", "salary"],
  }),
  createCalculator({
    slug: "rate-of-return",
    title: "Rate of Return Calculator",
    category: "Investing",
    shortDescription: "Calculate simple return including income received.",
    inputs: [
      input("initial", "Initial investment", 100000, 1, 100000000, 1000, "INR"),
      input("final", "Ending value", 130000, 1, 100000000, 1000, "INR"),
      input("income", "Income received", 5000, 0, 10000000, 1000, "INR"),
    ],
    calculate: ({ initial, final, income }) => {
      const gain = final + income - initial;
      return {
        summary: [
          summary("Total return", gain / initial * 100, percent(gain / initial * 100), "highlight"),
          summary("Net gain", gain, inr(gain), gain >= 0 ? "positive" : "danger"),
          summary("Ending wealth", final + income, inr(final + income)),
        ],
        chart: bar([
          { label: "Initial", value: initial, color: palette.primary },
          { label: "Ending wealth", value: final + income, color: palette.accent },
        ]),
        breakdown: [["Income received", inr(income)]],
      };
    },
    related: ["cagr", "xirr", "profit-loss", "lumpsum"],
  }),
  createCalculator({
    slug: "bond-yield",
    title: "Bond Yield Calculator",
    category: "Investing",
    shortDescription: "Estimate approximate yield to maturity for a bond.",
    inputs: [
      input("face", "Face value", 1000, 100, 1000000, 100, "INR"),
      input("price", "Current price", 950, 100, 1000000, 100, "INR"),
      input("coupon", "Annual coupon rate", 7, 0, 20, 0.1, "%"),
      input("years", "Years to maturity", 5, 1, 40, 1, "years"),
    ],
    calculate: ({ face, price, coupon, years }) => {
      const annualCoupon = face * coupon / 100;
      const ytm = (annualCoupon + (face - price) / years) / ((face + price) / 2) * 100;
      return {
        summary: [
          summary("Approx. YTM", ytm, percent(ytm), "highlight"),
          summary("Annual coupon", annualCoupon, inr(annualCoupon)),
          summary("Maturity gain/loss", face - price, inr(face - price), face >= price ? "positive" : "danger"),
        ],
        chart: bar([
          { label: "Price", value: price, color: palette.primary },
          { label: "Face value", value: face, color: palette.accent },
        ]),
        breakdown: [["Coupon rate", percent(coupon)], ["Years to maturity", `${years} years`]],
      };
    },
    related: ["fd", "rate-of-return", "cagr", "lumpsum"],
  }),
  createCalculator({
    slug: "fd-rd",
    title: "FD/RD Calculator",
    category: "Savings",
    shortDescription: "Compare fixed deposit and recurring deposit maturity.",
    inputs: [
      input("fdPrincipal", "FD deposit", 200000, 0, 10000000, 1000, "INR"),
      input("rdMonthly", "RD monthly deposit", 10000, 0, 500000, 500, "INR"),
      input("rate", "Interest rate", 7, 1, 15, 0.1, "%"),
      input("years", "Tenure", 5, 1, 10, 1, "years"),
    ],
    calculate: ({ fdPrincipal, rdMonthly, rate, years }) => {
      const fdValue = compound(fdPrincipal, rate, years, 4);
      const rdValue = sipFutureValue(rdMonthly, rate, years * 12, false);
      return {
        summary: [
          summary("FD maturity", fdValue, inr(fdValue), "highlight"),
          summary("RD maturity", rdValue, inr(rdValue)),
          summary("Combined maturity", fdValue + rdValue, inr(fdValue + rdValue), "positive"),
        ],
        chart: bar([
          { label: "FD", value: fdValue, color: palette.primary },
          { label: "RD", value: rdValue, color: palette.accent },
        ]),
        breakdown: [["Interest rate", percent(rate)], ["Tenure", `${years} years`]],
      };
    },
    related: ["fd", "rd", "ppf", "compound-interest"],
  }),
];

function loanResult(principal, rate, years) {
  const months = years * 12;
  const payment = emi(principal, rate, months);
  const total = payment * months;

  return {
    summary: [
      summary("Monthly EMI", payment, inr(payment), "highlight"),
      summary("Total interest", total - principal, inr(total - principal), "danger"),
      summary("Total payment", total, inr(total)),
    ],
    chart: donut([
      { label: "Principal", value: principal, color: palette.primary },
      { label: "Interest", value: Math.max(0, total - principal), color: palette.danger },
    ]),
    trend: bar([
      { label: "Principal", value: principal, color: palette.primary },
      { label: "Interest", value: Math.max(0, total - principal), color: palette.danger },
    ]),
    breakdown: [["Loan tenure", `${months} months`], ["Interest rate", percent(rate)]],
  };
}

const additionalCalculators = [
  createCalculator({
    slug: "home-loan",
    title: "Home Loan Calculator",
    category: "Loans",
    shortDescription: "Estimate home loan EMI, total interest, and repayment for a property purchase.",
    inputs: [
      input("principal", "Home loan amount", 5000000, 100000, 200000000, 100000, "INR"),
      input("rate", "Home loan interest", 8.5, 1, 20, 0.1, "%"),
      input("years", "Loan tenure", 20, 1, 30, 1, "years"),
    ],
    calculate: ({ principal, rate, years }) => loanResult(principal, rate, years),
    related: ["emi", "loan-prepayment", "rent-vs-buy", "income-tax"],
  }),
  createCalculator({
    slug: "car-loan",
    title: "Car Loan Calculator",
    category: "Loans",
    shortDescription: "Calculate car loan EMI and total interest before buying a vehicle.",
    inputs: [
      input("principal", "Car loan amount", 800000, 50000, 10000000, 25000, "INR"),
      input("rate", "Interest rate", 9.5, 1, 25, 0.1, "%"),
      input("years", "Loan tenure", 5, 1, 10, 1, "years"),
    ],
    calculate: ({ principal, rate, years }) => loanResult(principal, rate, years),
    related: ["emi", "loan-prepayment", "salary", "rate-of-return"],
  }),
  createCalculator({
    slug: "education-loan",
    title: "Education Loan Calculator",
    category: "Loans",
    shortDescription: "Estimate education loan EMI and interest for higher studies.",
    inputs: [
      input("principal", "Education loan amount", 1500000, 50000, 50000000, 50000, "INR"),
      input("rate", "Interest rate", 10, 1, 25, 0.1, "%"),
      input("years", "Repayment tenure", 8, 1, 15, 1, "years"),
    ],
    calculate: ({ principal, rate, years }) => loanResult(principal, rate, years),
    related: ["emi", "income-tax", "salary", "goal-sip"],
  }),
  createCalculator({
    slug: "simple-interest",
    title: "Simple Interest Calculator",
    category: "Savings",
    shortDescription: "Calculate interest when interest is earned only on the original principal.",
    inputs: [
      input("principal", "Principal", 100000, 1000, 10000000, 1000, "INR"),
      input("rate", "Annual interest", 8, 0, 30, 0.1, "%"),
      input("years", "Time", 5, 1, 40, 1, "years"),
    ],
    calculate: ({ principal, rate, years }) => {
      const interest = principal * rate * years / 100;
      const total = principal + interest;
      return {
        summary: [
          summary("Total amount", total, inr(total), "highlight"),
          summary("Principal", principal, inr(principal)),
          summary("Simple interest", interest, inr(interest), "positive"),
        ],
        chart: donut([
          { label: "Principal", value: principal, color: palette.primary },
          { label: "Interest", value: Math.max(0, interest), color: palette.secondary },
        ]),
        breakdown: [["Formula", "P x R x T / 100"], ["Interest rate", percent(rate)]],
      };
    },
    related: ["compound-interest", "fd", "rate-of-return", "cagr"],
  }),
  createCalculator({
    slug: "brokerage",
    title: "Brokerage Calculator",
    category: "Trading",
    shortDescription: "Estimate brokerage, taxes, and net profit on a stock trade.",
    inputs: [
      input("buy", "Buy price", 1000, 1, 1000000, 1, "INR"),
      input("sell", "Sell price", 1050, 1, 1000000, 1, "INR"),
      input("quantity", "Quantity", 100, 1, 100000, 1, "shares"),
      input("brokeragePct", "Brokerage", 0.03, 0, 1, 0.01, "%"),
      input("taxPct", "Other charges", 0.12, 0, 2, 0.01, "%"),
    ],
    calculate: ({ buy, sell, quantity, brokeragePct, taxPct }) => {
      const turnover = (buy + sell) * quantity;
      const gross = (sell - buy) * quantity;
      const charges = turnover * (brokeragePct + taxPct) / 100;
      const net = gross - charges;
      return {
        summary: [
          summary("Net profit/loss", net, inr(Math.abs(net)), net >= 0 ? "positive" : "danger"),
          summary("Gross profit/loss", gross, inr(Math.abs(gross))),
          summary("Estimated charges", charges, inr(charges), "danger"),
        ],
        chart: bar([
          { label: "Gross P/L", value: Math.abs(gross), color: gross >= 0 ? palette.primary : palette.danger },
          { label: "Charges", value: charges, color: palette.secondary },
          { label: "Net P/L", value: Math.abs(net), color: net >= 0 ? palette.accent : palette.danger },
        ]),
        breakdown: [["Turnover", inr(turnover)], ["Quantity", plainNumber(quantity)]],
      };
    },
    related: ["profit-loss", "gst", "rate-of-return", "tax"],
  }),
  createCalculator({
    slug: "nps",
    title: "NPS Calculator",
    category: "Retirement",
    shortDescription: "Project National Pension System corpus and possible annuity income.",
    inputs: [
      input("monthly", "Monthly contribution", 10000, 500, 500000, 500, "INR"),
      input("age", "Current age", 30, 18, 60, 1, "years"),
      input("returnRate", "Expected return", 10, 1, 18, 0.1, "%"),
      input("annuityPct", "Annuity allocation", 40, 40, 100, 1, "%"),
      input("annuityRate", "Annuity rate", 6, 1, 12, 0.1, "%"),
    ],
    calculate: ({ monthly, age, returnRate, annuityPct, annuityRate }) => {
      const years = Math.max(1, 60 - age);
      const invested = monthly * years * 12;
      const corpus = sipFutureValue(monthly, returnRate, years * 12);
      const annuityCorpus = corpus * annuityPct / 100;
      const monthlyPension = annuityCorpus * annuityRate / 100 / 12;
      return {
        summary: [
          summary("Estimated corpus", corpus, inr(corpus), "highlight"),
          summary("Total invested", invested, inr(invested)),
          summary("Monthly pension", monthlyPension, inr(monthlyPension), "positive"),
        ],
        chart: donut([
          { label: "Lump sum", value: corpus - annuityCorpus, color: palette.primary },
          { label: "Annuity corpus", value: annuityCorpus, color: palette.secondary },
        ]),
        trend: line(futureSeries(monthly, returnRate, years), ["invested", "value"]),
        breakdown: [["Years to 60", `${years} years`], ["Annuity allocation", percent(annuityPct)]],
      };
    },
    related: ["retirement", "annual-retirement-income", "epf", "ppf"],
  }),
  createCalculator({
    slug: "sukanya-samriddhi",
    title: "Sukanya Samriddhi Calculator",
    category: "Savings",
    shortDescription: "Estimate Sukanya Samriddhi Yojana maturity value for annual deposits.",
    inputs: [
      input("annual", "Annual deposit", 150000, 250, 150000, 250, "INR"),
      input("rate", "Interest rate", 8.2, 1, 12, 0.1, "%"),
      input("years", "Deposit years", 15, 1, 15, 1, "years"),
      input("maturityYears", "Maturity period", 21, 15, 21, 1, "years"),
    ],
    calculate: ({ annual, rate, years, maturityYears }) => {
      let balance = 0;
      const rows = [];
      for (let year = 1; year <= maturityYears; year += 1) {
        if (year <= years) balance += annual;
        balance *= 1 + rate / 100;
        rows.push({ label: `Year ${year}`, invested: annual * Math.min(year, years), value: balance });
      }
      const invested = annual * years;
      return {
        summary: [
          summary("Maturity amount", balance, inr(balance), "highlight"),
          summary("Total deposits", invested, inr(invested)),
          summary("Interest earned", balance - invested, inr(balance - invested), "positive"),
        ],
        chart: donut([
          { label: "Deposits", value: invested, color: palette.primary },
          { label: "Interest", value: Math.max(0, balance - invested), color: palette.secondary },
        ]),
        trend: line(rows, ["invested", "value"]),
        breakdown: [["Deposit years", `${years} years`], ["Maturity period", `${maturityYears} years`]],
      };
    },
    related: ["ppf", "fd", "goal-sip", "compound-interest"],
  }),
  createCalculator({
    slug: "goal-planner",
    title: "Goal Planner Calculator",
    category: "Planning",
    shortDescription: "Plan the monthly investment required to reach a financial goal.",
    inputs: [
      input("goal", "Target amount", 3000000, 10000, 100000000, 10000, "INR"),
      input("current", "Current savings", 100000, 0, 10000000, 10000, "INR"),
      input("rate", "Expected return", 10, 1, 25, 0.1, "%"),
      input("years", "Time to goal", 8, 1, 40, 1, "years"),
    ],
    calculate: ({ goal, current, rate, years }) => {
      const futureCurrent = compound(current, rate, years, 1);
      const gap = Math.max(0, goal - futureCurrent);
      const monthly = gap / (sipFutureValue(1, rate, years * 12) || 1);
      return {
        summary: [
          summary("Monthly investment", monthly, inr(monthly), "highlight"),
          summary("Future current savings", futureCurrent, inr(futureCurrent)),
          summary("Goal gap", gap, inr(gap), "danger"),
        ],
        chart: donut([
          { label: "Current savings growth", value: Math.min(goal, futureCurrent), color: palette.primary },
          { label: "Gap to fund", value: gap, color: palette.danger },
        ]),
        breakdown: [["Goal amount", inr(goal)], ["Time to goal", `${years} years`]],
      };
    },
    related: ["sip", "retirement", "inflation", "ppf"],
  }),
];

export const calculators = [...coreCalculators, ...additionalCalculators];

export const calculatorMap = new Map(
  calculators.flatMap((calculator) => [
    [calculator.slug, calculator],
    [calculator.canonicalSlug, calculator],
    ...(calculator.aliases || []).map((alias) => [alias, calculator]),
  ]),
);

export const categories = ["All", ...Array.from(new Set(calculators.map((calculator) => calculator.category)))];

export function getCalculator(slug) {
  return calculatorMap.get(slug) || calculatorMap.get(legacySlug(slug)) || calculatorMap.get(canonicalSlug(slug));
}

export function getInitialValues(calculator) {
  return Object.fromEntries(calculator.inputs.map((item) => [item.key, item.defaultValue]));
}

export function getRelatedCalculators(calculator) {
  const explicit = (calculator.related || []).map(getCalculator).filter(Boolean);
  const fallback = calculators
    .filter((item) => item.slug !== calculator.slug && item.category === calculator.category)
    .slice(0, 4);

  return Array.from(new Map([...explicit, ...fallback].map((item) => [item.slug, item])).values()).slice(0, 6);
}

export { compactInr };
