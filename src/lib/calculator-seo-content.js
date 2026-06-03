function pack({ title, description, keywords, sections, formula, example, faqs, applicationCategory = "FinanceApplication" }) {
  return {
    seo: {
      title,
      description,
      keywords,
    },
    schema: {
      name: title.replace(" - Free Online", ""),
      description,
      applicationCategory,
    },
    education: {
      sections,
      formula,
      example,
    },
    faqs,
  };
}

function section(title, body) {
  return { title, body };
}

function faq(q, a) {
  return { q, a };
}

export const calculatorSeoContent = {
  sip: pack({
    title: "SIP Calculator - Mutual Fund SIP Returns Online",
    description: "Calculate mutual fund SIP maturity value, invested amount, and estimated returns with an India-focused SIP calculator.",
    keywords: ["mutual fund sip calculator returns", "sip calculator with 15 percent return", "how much sip to invest for 1 crore", "monthly sip calculator india"],
    sections: [
      section("How to calculate your SIP returns", "A Systematic Investment Plan helps you invest a fixed amount every month and benefit from rupee cost averaging. This SIP calculator estimates the maturity value, total invested amount, and projected wealth gain for a chosen monthly investment, expected return, and time period."),
      section("Why SIP planning improves long-term investing", "SIP projections make the gap between contribution and compounding visible. Instead of only asking whether a fund can deliver a return, you can test whether your monthly amount and investment horizon are strong enough for the target you have in mind."),
      section("Best use cases for this SIP calculator", "Use it before starting a mutual fund SIP, increasing an existing SIP, comparing different return assumptions, or estimating goals like 50 lakhs, 1 crore, retirement savings, or a child's education fund."),
    ],
    formula: "Future value = monthly SIP x [((1 + monthly return)^months - 1) / monthly return] x (1 + monthly return). Monthly return is annual return divided by 12 and by 100.",
    example: "For example, enter Rs. 10,000 monthly, 12 percent expected return, and 10 years to compare invested amount with estimated maturity value.",
    faqs: [
      faq("What is a realistic return assumption for SIP planning?", "Many investors test equity SIPs with a long-term range such as 10 percent to 12 percent, then also check a conservative lower-return case because market returns are not guaranteed."),
      faq("Can I stop, pause, or increase a SIP later?", "Most SIPs are flexible and can be paused, stopped, or increased, but fund-specific rules, mandates, and lock-in products such as ELSS should be checked before acting."),
    ],
  }),
  lumpsum: pack({
    title: "Lumpsum Calculator - One-Time Investment Growth",
    description: "Estimate the future value of a one-time investment using expected return and holding period.",
    keywords: ["lumpsum mutual fund calculator", "one time investment calculator", "lumpsum investment returns calculator", "mutual fund lumpsum calculator india"],
    sections: [
      section("How a lumpsum investment grows", "A lumpsum investment starts compounding from day one because the entire amount is invested upfront. This calculator estimates the final value, absolute gain, and growth trend for a chosen expected annual return and investment period."),
      section("When to use a lumpsum calculator", "Use it when comparing a bonus, inheritance, fixed deposit maturity, or idle cash deployment. It is especially useful for checking whether a one-time amount can support a goal without monthly contributions."),
      section("Lumpsum vs SIP thinking", "A lumpsum can grow faster when markets perform well because more money is invested for longer, while a SIP spreads entry risk over time. Testing both calculators gives a clearer view of trade-offs."),
    ],
    formula: "Future value = principal x (1 + annual return / 100)^years.",
    example: "If you invest Rs. 1,00,000 for 10 years at 12 percent, the calculator projects the maturity amount and estimated return over the original principal.",
    faqs: [
      faq("Is lumpsum investing better than SIP investing?", "It depends on timing, risk tolerance, and cash availability. Lumpsum investing can compound more when markets rise, while SIP investing spreads entry points over time."),
      faq("Should I use current market returns as the expected return?", "Use a realistic long-term assumption and test lower values too. Short-term market performance should not be treated as a guaranteed future return."),
    ],
  }),
  swp: pack({
    title: "SWP Calculator - Systematic Withdrawal Plan Income",
    description: "Estimate monthly withdrawal sustainability and remaining corpus for a mutual fund SWP.",
    keywords: ["swp calculator mutual fund", "systematic withdrawal plan calculator", "monthly income from mutual fund calculator", "retirement swp calculator india"],
    sections: [
      section("Generate monthly income with an SWP", "A Systematic Withdrawal Plan lets you withdraw a fixed amount from an invested corpus at regular intervals. This calculator estimates whether the corpus may survive the selected withdrawal period after considering expected portfolio return."),
      section("SWP vs fixed deposit income", "Fixed deposits provide predictable interest but may be less tax-efficient and may not beat inflation. An SWP can offer growth potential, but the balance can fall if withdrawals are too high or returns are weak."),
      section("Choosing a safer withdrawal rate", "A practical SWP plan keeps annual withdrawals below expected portfolio returns and includes a buffer for market volatility. Retirees should test conservative return assumptions before relying on the income."),
    ],
    formula: "Each month, balance = previous balance x (1 + annual return / 12 / 100) - monthly withdrawal.",
    example: "Enter a Rs. 50,00,000 corpus, Rs. 40,000 monthly withdrawal, and 8 percent expected return to see whether the corpus lasts through the selected period.",
    faqs: [
      faq("Is SWP income completely tax-free?", "No. Tax treatment depends on the fund type, holding period, and capital gains rules. The calculator estimates cash flow, not final tax liability."),
      faq("What is a safe SWP withdrawal rate?", "A safer plan usually keeps annual withdrawals lower than expected returns and checks a downside scenario so the corpus is less likely to deplete early."),
    ],
  }),
  emi: pack({
    title: "EMI Calculator - Loan EMI and Interest Online",
    description: "Calculate monthly EMI, total interest, and total repayment for home, car, personal, or education loans.",
    keywords: ["emi calculator india", "loan emi calculator", "home loan emi calculator for 50 lakhs", "monthly installment calculator"],
    sections: [
      section("Understand your loan repayment", "An EMI is the fixed monthly payment used to repay a loan over a selected tenure. This calculator breaks the loan into monthly EMI, total interest payable, and total repayment so the borrowing cost is visible before you commit."),
      section("Why tenure matters so much", "A longer tenure reduces the monthly EMI but usually increases the total interest paid over the loan lifetime. A shorter tenure raises EMI pressure but can save a large amount of interest."),
      section("How to compare loan offers", "Use the same loan amount and tenure while changing only the interest rate. This makes it easier to compare banks, NBFCs, processing fees, and the affordability of different repayment schedules."),
    ],
    formula: "EMI = P x r x (1 + r)^n / ((1 + r)^n - 1), where P is principal, r is monthly interest rate, and n is total months.",
    example: "For a Rs. 25,00,000 loan at 8.5 percent for 20 years, the calculator shows monthly EMI, total interest, and full repayment amount.",
    faqs: [
      faq("Does choosing a longer tenure reduce total loan cost?", "No. It can reduce the monthly EMI, but it generally increases the total interest paid because the loan remains outstanding for longer."),
      faq("Can this calculator be used for any loan?", "Yes, it works for standard reducing-balance loans such as home, car, personal, and education loans, as long as you know the principal, rate, and tenure."),
    ],
  }),
  fd: pack({
    title: "FD Calculator - Fixed Deposit Maturity Value",
    description: "Calculate fixed deposit maturity amount and interest earned with compounding frequency.",
    keywords: ["fd maturity calculator", "fixed deposit calculator india", "fd interest calculator quarterly compounding", "bank fd calculator"],
    sections: [
      section("Estimate fixed deposit maturity", "A fixed deposit locks in a deposit amount for a defined tenure and interest rate. This calculator estimates maturity value and interest earned while letting you adjust compounding frequency."),
      section("Why compounding frequency matters", "Banks may compound interest quarterly, monthly, half-yearly, or annually. More frequent compounding can produce a slightly higher maturity value for the same stated annual rate."),
      section("Planning safe savings with FDs", "Use this tool to compare FD tenures, rates, and payout assumptions before parking emergency funds, short-term savings, or low-risk capital."),
    ],
    formula: "Maturity amount = principal x (1 + annual rate / compounding frequency / 100)^(frequency x years).",
    example: "Enter Rs. 2,00,000, 7 percent annual interest, 3 years, and quarterly compounding to estimate FD maturity value.",
    faqs: [
      faq("Is FD interest taxable?", "Yes. Fixed deposit interest is generally taxable as per your income slab, and banks may deduct TDS where applicable."),
      faq("Does the calculator include premature withdrawal penalty?", "No. It estimates maturity for the selected rate and tenure. Premature withdrawal rules and penalties vary by bank."),
    ],
  }),
  rd: pack({
    title: "RD Calculator - Recurring Deposit Maturity",
    description: "Estimate recurring deposit maturity amount from monthly deposits, interest rate, and tenure.",
    keywords: ["rd maturity calculator", "recurring deposit calculator india", "monthly deposit interest calculator", "rd interest calculator"],
    sections: [
      section("Build savings with monthly deposits", "A recurring deposit helps you save a fixed amount every month while earning interest. This calculator estimates the final maturity amount, total deposits, and interest earned."),
      section("RD vs SIP for conservative savers", "RDs are typically used for predictable bank savings, while SIPs are market-linked and can fluctuate. Use RD for stable short-term saving goals and SIP for growth-oriented long-term goals."),
      section("When this calculator helps", "Use it for goals like school fees, a vehicle down payment, travel planning, or any recurring monthly saving plan where you want to know the expected maturity value."),
    ],
    formula: "The calculator compounds monthly deposits using the selected annual rate over the total number of months.",
    example: "Enter Rs. 10,000 monthly for 5 years at 7 percent to estimate RD maturity value and interest earned.",
    faqs: [
      faq("Is RD interest taxable?", "Yes. Recurring deposit interest is generally taxable according to your income slab, and TDS rules may apply."),
      faq("Can I change the RD monthly amount after opening it?", "Usually the monthly deposit is fixed for a specific RD account. Check your bank rules if you need flexibility."),
    ],
  }),
  ppf: pack({
    title: "PPF Calculator - Public Provident Fund Maturity",
    description: "Project Public Provident Fund maturity value, annual deposits, and tax-free interest over the lock-in period.",
    keywords: ["ppf maturity value calculator 15 years", "public provident fund calculator", "ppf interest calculator india", "ppf calculator 1.5 lakh investment"],
    sections: [
      section("Maximize long-term tax-free savings", "Public Provident Fund is a government-backed long-term savings option often used for retirement and conservative wealth building. This calculator projects the maturity amount from annual contributions, rate, and tenure."),
      section("How PPF compounding works", "PPF interest is compounded annually. Because the account has a long lock-in period, consistent annual deposits can build a meaningful corpus even at conservative rates."),
      section("Why PPF is popular in India", "PPF is widely used because contributions are eligible under Section 80C in the old tax regime, the interest is tax-free under current rules, and the maturity proceeds are also tax-free."),
    ],
    formula: "Each year, balance = (previous balance + annual contribution) x (1 + PPF rate / 100).",
    example: "Enter Rs. 1,50,000 annually for 15 years at the selected PPF rate to estimate total deposits, interest, and maturity amount.",
    faqs: [
      faq("What is the maximum annual PPF deposit?", "The current small-savings rules list a maximum deposit of Rs. 1,50,000 in a financial year, but you should confirm current rules before investing."),
      faq("Can I withdraw PPF before 15 years?", "PPF has a 15-year maturity period, with limited loan and partial withdrawal options subject to scheme rules."),
    ],
  }),
  epf: pack({
    title: "EPF Calculator - Employee Provident Fund Corpus",
    description: "Estimate Employee Provident Fund accumulation from salary, contribution rates, interest, and contribution period.",
    keywords: ["epf calculator india", "pf calculator salary", "employee provident fund calculator", "epf retirement corpus calculator"],
    sections: [
      section("Plan your retirement with EPF", "Employee Provident Fund is a salary-linked retirement saving scheme where employee and employer contributions build a long-term corpus. This calculator estimates the future balance using monthly basic wage, contribution percentages, interest rate, and years."),
      section("How employer contribution is usually split", "In the standard structure, the employee contributes 12 percent of wages, while the employer contribution is split between EPF and EPS according to EPFO rules. Salary caps and employer policies can affect real contributions."),
      section("Why EPF projections matter", "EPF is often the largest low-risk retirement asset for salaried employees. Projecting it helps you decide how much more to invest through SIPs, NPS, PPF, or other retirement plans."),
    ],
    formula: "Estimated monthly contribution = monthly basic wage x (employee percent + employer percent) / 100, then compounded monthly using the annual EPF rate.",
    example: "Enter Rs. 50,000 monthly basic wage, 12 percent employee contribution, 12 percent employer contribution, and 20 years to project the EPF corpus.",
    faqs: [
      faq("Can I contribute more than the standard EPF percentage?", "Employees can usually contribute extra through VPF, but employer contribution may remain capped by policy and statutory rules."),
      faq("Does this calculator include EPS wage limits?", "No. It is a planning estimate using the percentages you enter. Actual EPF and EPS split can depend on wage limits and employer payroll rules."),
    ],
  }),
  "mutual-fund-returns": pack({
    title: "Mutual Fund Calculator - SIP and Lumpsum Returns",
    description: "Compare mutual fund SIP and one-time investment growth with expected return and holding period.",
    keywords: ["mutual fund calculator india", "sip and lumpsum calculator", "mutual fund returns calculator", "mutual fund investment calculator online"],
    sections: [
      section("Compare SIP and lumpsum growth together", "Mutual fund investors often use both monthly SIPs and one-time investments. This calculator combines both modes to estimate total invested amount, projected value, and return."),
      section("Why combined return planning helps", "A combined view is useful when you invest a bonus upfront and continue monthly SIPs. It helps you understand how much each route contributes to the final corpus."),
      section("Use it for realistic portfolio planning", "Change the expected return and holding period to compare conservative, normal, and optimistic outcomes before deciding how much to invest."),
    ],
    formula: "Total value = SIP future value + lumpsum future value. SIP uses monthly compounding, while lumpsum uses annual compounding over the holding period.",
    example: "Enter monthly SIP, one-time investment, expected annual return, and holding period to estimate total mutual fund value.",
    faqs: [
      faq("Does this calculate actual mutual fund NAV returns?", "No. It estimates growth from an expected return assumption. Actual mutual fund returns depend on market performance and fund expenses."),
      faq("Can I use this for ELSS funds?", "Yes for return projection, but ELSS has lock-in and tax rules that are not fully modeled by this calculator."),
    ],
  }),
  "income-tax": pack({
    title: "Income Tax Calculator 2026 - Old vs New Regime",
    description: "Compare Indian income tax under the old and new tax regimes for AY 2026-27 with deductions, standard deduction, slabs, and cess.",
    keywords: ["new tax regime vs old tax regime calculator 2026", "income tax calculator for salaried employees india", "old vs new tax regime calculator", "tax calculation on 15 lpa salary"],
    sections: [
      section("Choose between the old and new tax regime", "This calculator compares tax under the new regime and old regime so salaried individuals can see which option may produce the lower tax outgo. It uses gross annual income, new-regime standard deduction, and old-regime deductions as the main planning inputs."),
      section("Key difference between regimes", "The new regime generally offers lower slab rates with fewer deductions. The old regime keeps higher slab rates but allows many exemptions and deductions such as HRA, Section 80C, and other eligible claims."),
      section("Income tax calculation flow", "Taxable income is calculated after subtracting the relevant standard deduction and eligible deductions. Tax is then applied slab by slab, and health and education cess is added to the computed tax."),
    ],
    formula: "New taxable income = gross income - new-regime standard deduction. Old taxable income = gross income - old-regime standard deduction - eligible deductions. Tax is then calculated slab-wise with 4 percent cess.",
    example: "For a Rs. 16,00,000 salary, test the default Rs. 75,000 new-regime standard deduction and your actual old-regime deductions to compare both regimes.",
    faqs: [
      faq("Is the new tax regime better for a 12 LPA salary?", "It often depends on deductions. The new regime can be better when deductions are low, while the old regime may win when HRA, 80C, home loan interest, and other deductions are substantial."),
      faq("Can salaried individuals switch regimes every year?", "For non-business income, the Income Tax Department guidance says the option can generally be exercised every year in the ITR filed by the due date."),
    ],
  }),
  gst: pack({
    title: "GST Calculator - Add or Remove GST Online",
    description: "Add GST to a base amount or remove GST from an inclusive bill and calculate the GST component.",
    keywords: ["gst calculator add remove", "gst inclusive calculator", "gst exclusive calculator india", "calculate gst amount online"],
    applicationCategory: "BusinessApplication",
    sections: [
      section("Calculate GST inclusively or exclusively", "This GST calculator helps business owners, freelancers, and buyers add GST to a base price or reverse-calculate the base amount from a GST-inclusive bill."),
      section("Understanding GST components", "For intra-state sales, GST is generally split into CGST and SGST. For inter-state sales, IGST applies. This calculator focuses on the total GST amount and final price."),
      section("When to use this calculator", "Use it while preparing invoices, checking purchase bills, pricing products, or comparing pre-tax and post-tax transaction values."),
    ],
    formula: "GST-exclusive tax = amount x GST rate / 100. GST-inclusive base = total amount / (1 + GST rate / 100).",
    example: "Enter Rs. 10,000 and 18 percent GST to add tax, or switch to inclusive mode to find the base price inside a GST-paid bill.",
    faqs: [
      faq("How do I remove GST from a total bill?", "Divide the GST-inclusive amount by 1 + GST rate / 100. The difference between total and base amount is the GST component."),
      faq("Does this show CGST, SGST, and IGST separately?", "It estimates the total GST amount. You can split it into CGST and SGST equally for many intra-state cases, subject to invoice rules."),
    ],
  }),
  xirr: pack({
    title: "XIRR Calculator - Irregular Investment Returns",
    description: "Estimate annualized return for irregular mutual fund investments, SIPs, withdrawals, and current value.",
    keywords: ["xirr calculator mutual funds", "xirr calculator online", "irregular investment return calculator", "annualized return calculator sip"],
    sections: [
      section("Measure returns for irregular cash flows", "XIRR is useful when investments do not happen as one simple lump sum. This calculator estimates annualized return after considering an initial investment, monthly additions, holding period, and current value."),
      section("Why XIRR is better for SIP-style investing", "CAGR works cleanly for one start value and one end value. XIRR handles uneven cash flows, which makes it more suitable for SIPs, top-ups, redemptions, and real portfolio activity."),
      section("How to interpret XIRR", "A positive XIRR means the current value is above invested cash flows on an annualized basis. Compare it with CAGR, benchmark returns, and risk before judging performance."),
    ],
    formula: "XIRR is the annualized rate that makes the net present value of all dated cash flows equal to zero.",
    example: "Enter initial investment, monthly investment, current value, and holding months to estimate annualized XIRR.",
    faqs: [
      faq("Is XIRR the same as CAGR?", "No. CAGR is best for a single investment period, while XIRR is designed for multiple cash flows on different dates."),
      faq("Can I use this for mutual fund SIP returns?", "Yes. XIRR is commonly used to evaluate SIP and irregular mutual fund investment performance."),
    ],
  }),
  cagr: pack({
    title: "CAGR Calculator - Annualized Growth Rate",
    description: "Calculate compound annual growth rate between an initial value and final value over time.",
    keywords: ["cagr calculator online", "annualized return calculator", "compound annual growth rate calculator", "cagr vs xirr calculator"],
    sections: [
      section("Calculate annualized growth clearly", "CAGR shows the steady annual growth rate that would turn the initial value into the final value over a selected period. It smooths ups and downs into one comparable percentage."),
      section("When CAGR is useful", "Use CAGR for lumpsum investments, business revenue growth, portfolio value growth, property appreciation, or any situation with one beginning value and one ending value."),
      section("CAGR limitations", "CAGR does not show volatility, interim losses, or extra investments. If there are regular deposits or withdrawals, use XIRR instead."),
    ],
    formula: "CAGR = ((final value / initial value)^(1 / years) - 1) x 100.",
    example: "If Rs. 1,00,000 becomes Rs. 2,50,000 in 5 years, the calculator estimates the annualized CAGR.",
    faqs: [
      faq("What is a good CAGR?", "A good CAGR depends on asset class, risk, and time period. Compare it with inflation, benchmark returns, and safer alternatives."),
      faq("Why can CAGR be misleading?", "It smooths returns and hides volatility, so it should not be the only measure used for risky investments."),
    ],
  }),
  "goal-sip": pack({
    title: "Goal SIP Calculator - Monthly SIP for Target Amount",
    description: "Calculate the monthly SIP needed to reach a future financial goal after accounting for current investment and expected return.",
    keywords: ["goal sip calculator", "how much sip for 1 crore", "monthly investment required for 50 lakhs", "target amount sip calculator"],
    sections: [
      section("Reverse-calculate your SIP goal", "A goal SIP calculator starts with the target amount and works backward to estimate the monthly SIP needed. It is useful for planning education, home down payment, retirement, travel, or any future corpus."),
      section("Include current investments", "Existing investments reduce the future gap if they continue compounding. This calculator estimates the future value of current savings first, then calculates the monthly SIP required for the remaining gap."),
      section("Use step-up thinking", "If the required monthly SIP feels high, consider increasing investments gradually with salary hikes. A yearly step-up strategy can make ambitious goals easier to fund."),
    ],
    formula: "Required SIP = future goal gap / future value of Rs. 1 invested monthly for the selected period and expected return.",
    example: "Enter a Rs. 50,00,000 goal, current investment, expected return, and years to goal to estimate monthly SIP needed.",
    faqs: [
      faq("How much SIP is required for Rs. 1 crore?", "It depends on time and expected return. Longer time periods reduce the monthly SIP because compounding has more time to work."),
      faq("Should I increase my SIP every year?", "Increasing SIPs with income growth can reduce goal pressure and improve the chance of reaching large targets on time."),
    ],
  }),
  retirement: pack({
    title: "Retirement Calculator - Corpus and SIP Planner",
    description: "Estimate retirement corpus and monthly investment needed after considering age, expenses, inflation, return, and current corpus.",
    keywords: ["retirement calculator india", "retirement corpus calculator", "how much money needed to retire in india", "fire calculator india"],
    sections: [
      section("Plan your financial independence", "Retirement planning needs more than a rough savings number. This calculator estimates the future corpus required after inflation and shows the monthly SIP needed to bridge the gap."),
      section("Inflation is the main retirement risk", "Expenses that feel manageable today may become much larger by retirement. The calculator inflates current monthly expenses to estimate future annual spending."),
      section("Using the 25x rule", "The calculator uses a simple 25x inflated annual expense rule as a planning benchmark. It is a starting point, not a substitute for a full retirement plan."),
    ],
    formula: "Required corpus = inflated annual expense x 25. Monthly SIP is calculated from the gap after compounding current corpus to retirement age.",
    example: "Enter current age, retirement age, monthly expenses, inflation, expected return, and current corpus to estimate retirement gap and SIP needed.",
    faqs: [
      faq("How much money is enough to retire in India?", "It depends on lifestyle, city, health, inflation, and family needs. A common starting benchmark is 25 to 35 times annual expenses at retirement."),
      faq("What is the 4 percent retirement rule?", "It is a withdrawal guideline suggesting a portfolio may last longer if annual withdrawals start near 4 percent and adjust for inflation, but it is not a guarantee."),
    ],
  }),
  "annual-retirement-income": pack({
    title: "Annual Retirement Income Calculator - Corpus Withdrawal",
    description: "Estimate annual and monthly income that may be supported by a retirement corpus over a chosen period.",
    keywords: ["retirement income calculator india", "annual retirement income calculator", "monthly income from retirement corpus", "safe withdrawal calculator"],
    sections: [
      section("Convert retirement corpus into income", "This calculator estimates the first-year annual income and monthly equivalent that a retirement corpus may support over a selected number of years."),
      section("Return vs inflation after retirement", "Retirement income planning depends on the real return, which is the gap between portfolio return and income growth or inflation. A small difference can strongly affect sustainable income."),
      section("How to use the result", "Treat the output as a planning range. Test lower returns, higher inflation, and longer income years before relying on the number for retirement decisions."),
    ],
    formula: "The calculator estimates income using an annuity-style formula based on corpus, post-retirement return, income growth, and income years.",
    example: "Enter a Rs. 2 crore corpus, 7 percent return, 5 percent income growth, and 25 income years to estimate first-year income.",
    faqs: [
      faq("Is the monthly income guaranteed?", "No. The estimate depends on return and inflation assumptions. Real portfolio income can change with market conditions and product choices."),
      faq("Should retirement income increase every year?", "In many plans it should, because inflation raises living costs. The income growth input helps model that need."),
    ],
  }),
  "loan-prepayment": pack({
    title: "Loan Prepayment Calculator - EMI and Interest Savings",
    description: "Estimate EMI reduction and interest savings from making a loan prepayment.",
    keywords: ["loan prepayment calculator", "home loan prepayment calculator", "how much interest save by prepaying loan", "loan prepayment vs investment calculator"],
    sections: [
      section("See how prepayment changes your loan", "Loan prepayment reduces outstanding principal. This calculator estimates current EMI, new EMI, monthly savings, and approximate interest savings after a lump-sum prepayment."),
      section("Prepayment vs investment decision", "If loan interest is high or cash-flow stress matters, prepayment can be valuable. If expected post-tax investment returns are higher than loan cost, investing may be worth comparing."),
      section("Check lender rules before paying", "Many floating-rate individual loans have favorable prepayment rules, but charges, tenure reduction choices, and EMI reset processes can differ by lender and loan type."),
    ],
    formula: "Current EMI and new EMI are calculated using the standard EMI formula before and after reducing principal by the prepayment amount.",
    example: "Enter Rs. 30,00,000 outstanding, 8.5 percent rate, 15 years remaining, and Rs. 3,00,000 prepayment to estimate monthly savings.",
    faqs: [
      faq("Does prepayment reduce EMI or tenure?", "Lenders often reduce tenure by default when EMI remains unchanged, but you may request EMI reduction depending on lender policy."),
      faq("Are there prepayment charges in India?", "Rules depend on lender and loan type. RBI guidance restricts prepayment penalties on many floating-rate term loans to individual borrowers, but always confirm with your lender."),
    ],
  }),
  hra: pack({
    title: "HRA Calculator - House Rent Allowance Exemption",
    description: "Calculate HRA exemption under Section 10(13A) using basic salary, HRA received, rent paid, and metro status.",
    keywords: ["hra exemption calculator", "hra calculator section 10 13a", "house rent allowance calculator india", "rent paid minus 10 percent salary calculator"],
    sections: [
      section("Calculate your HRA exemption accurately", "House Rent Allowance can reduce taxable salary when you live in rented accommodation and choose the old tax regime. This calculator estimates the exempt and taxable parts of HRA."),
      section("How the HRA rule works", "The exemption is the lowest of actual HRA received, rent paid minus 10 percent of salary, and 50 percent of salary for metro cities or 40 percent for non-metro cities."),
      section("When HRA planning matters", "Use this before tax declaration, ITR filing, rent changes, job switches, or moving between metro and non-metro cities."),
    ],
    formula: "HRA exemption = lowest of actual HRA received, rent paid - 10 percent of basic plus DA, and 50 percent or 40 percent of basic plus DA based on city.",
    example: "Enter annual basic plus DA, annual HRA, annual rent, and metro status to calculate exempt HRA and taxable HRA.",
    faqs: [
      faq("Can I claim HRA under the new tax regime?", "The HRA exemption is generally not available under the new tax regime. It is a benefit associated with the old regime."),
      faq("Can I claim HRA and home loan benefit together?", "It can be possible in specific situations, such as living on rent for work while owning a house elsewhere, but documentation and facts matter."),
    ],
  }),
  salary: pack({
    title: "Salary Calculator - CTC to Monthly In-Hand Pay",
    description: "Estimate monthly take-home salary from annual CTC after PF, tax, and other deductions.",
    keywords: ["in hand salary calculator", "ctc to monthly salary calculator", "take home salary calculator india", "salary calculator from ctc"],
    sections: [
      section("Know your true monthly take-home pay", "CTC is not the same as monthly salary. This calculator estimates in-hand pay after employee PF, annual tax, and other deductions."),
      section("CTC vs in-hand salary", "CTC includes the employer's total cost, which can include salary, employer contributions, benefits, bonuses, and statutory costs. In-hand salary is the amount credited after deductions."),
      section("Use it during job offer comparison", "When comparing offers, enter each CTC and expected deduction pattern to see which role produces stronger monthly cash flow."),
    ],
    formula: "Annual net salary = CTC - employee PF - annual tax - other deductions. Monthly in-hand = annual net salary / 12.",
    example: "Enter Rs. 12,00,000 CTC, basic salary percent, employee PF percent, annual tax, and other deductions to estimate monthly in-hand salary.",
    faqs: [
      faq("Why is in-hand salary lower than CTC?", "CTC can include employer contributions, benefits, bonuses, and deductions that are not paid as monthly cash."),
      faq("Does this include professional tax and insurance?", "It includes them only if you add those amounts under other deductions or annual tax inputs."),
    ],
  }),
  gratuity: pack({
    title: "Gratuity Calculator - 15/26 Formula Online",
    description: "Estimate gratuity payout using last drawn basic plus DA, completed service, and maximum payable cap.",
    keywords: ["gratuity calculator formula 15 26", "online gratuity calculator india", "gratuity payout calculator", "gratuity after 5 years calculator"],
    sections: [
      section("Estimate your gratuity payout", "Gratuity is a lump-sum benefit paid for long-term service. This calculator estimates the payable amount using the common 15/26 formula and a cap input."),
      section("How completed service affects gratuity", "The formula multiplies last drawn basic plus DA by years of service. Employer rules and statutory rounding can affect the final payable amount."),
      section("Use it before resignation or retirement", "Use this tool while reviewing full-and-final settlement, retirement benefits, or long-service compensation."),
    ],
    formula: "Gratuity = last drawn basic plus DA x 15 / 26 x completed years of service, limited by the selected cap.",
    example: "Enter Rs. 80,000 last drawn basic plus DA, 8 years of service, and the payable cap to estimate gratuity.",
    faqs: [
      faq("What is the minimum service for gratuity?", "In many standard cases, five years of continuous service is required, with exceptions such as death or disablement."),
      faq("Is gratuity taxable?", "Tax treatment depends on employer type, coverage, and exemption limits. Confirm current rules before filing taxes."),
    ],
  }),
  "compound-interest": pack({
    title: "Compound Interest Calculator - Interest on Interest",
    description: "Calculate compound interest growth with principal, annual rate, time, and compounding frequency.",
    keywords: ["compound interest calculator", "interest on interest calculator", "compound interest formula calculator", "monthly compounding calculator"],
    sections: [
      section("Understand the power of compounding", "Compound interest means your interest starts earning interest. This calculator shows how principal can grow when returns are reinvested over time."),
      section("Why frequency matters", "Monthly compounding usually produces a slightly higher result than annual compounding at the same annual rate because interest is added to the balance more often."),
      section("Where compound interest is used", "Use it for savings products, investment projections, education planning, retirement planning, and comparing simple interest with compounding."),
    ],
    formula: "A = P x (1 + r / n)^(n x t), where P is principal, r is annual rate as a decimal, n is compounding frequency, and t is years.",
    example: "Enter Rs. 1,00,000 at 10 percent for 5 years with quarterly compounding to estimate final amount and interest earned.",
    faqs: [
      faq("What is the Rule of 72?", "It is a quick estimate for doubling time: divide 72 by the annual return rate. At 8 percent, doubling takes roughly 9 years."),
      faq("Is compound interest always better than simple interest?", "For savers and investors, compounding usually helps. For borrowers, compounding can increase the cost of debt."),
    ],
  }),
  inflation: pack({
    title: "Inflation Calculator - Future Cost of Money",
    description: "Estimate how much today's expenses may cost in the future after inflation.",
    keywords: ["inflation calculator india", "future cost calculator", "cost after inflation calculator", "purchasing power calculator"],
    sections: [
      section("Estimate future cost of today's expenses", "Inflation reduces purchasing power over time. This calculator projects how much a current cost may become after a chosen number of years."),
      section("Why inflation matters for goals", "Education, healthcare, housing, and retirement expenses can rise sharply over long periods. A goal that looks large today may still be too small after inflation."),
      section("Use it with other planners", "Combine this calculator with SIP, goal SIP, and retirement calculators to set more realistic future targets."),
    ],
    formula: "Future cost = current cost x (1 + inflation rate / 100)^years.",
    example: "Enter Rs. 1,00,000 today, 6 percent inflation, and 10 years to estimate the future cost.",
    faqs: [
      faq("What inflation rate should I use?", "Use a conservative assumption based on the expense type. Education and healthcare may rise faster than general consumer inflation."),
      faq("Does inflation affect retirement planning?", "Yes. Retirement expenses can multiply over decades, so ignoring inflation can severely understate the required corpus."),
    ],
  }),
  "rent-vs-buy": pack({
    title: "Rent vs Buy Calculator - Home Decision India",
    description: "Compare renting costs with buying a home using price, down payment, loan rate, EMI, rent, and rent growth.",
    keywords: ["rent vs buy calculator india", "is it better to rent or buy a house calculator", "home buying vs renting calculator", "rent vs emi calculator"],
    sections: [
      section("Compare renting with buying a home", "Buying a home creates ownership but also requires down payment, EMI, maintenance, and transaction costs. Renting gives flexibility but rent can rise over time."),
      section("What this calculator compares", "The tool estimates buy-side EMI, loan amount, total rent over the loan period, and key assumptions such as rent growth and down payment."),
      section("How to make a smarter decision", "Use the result as a starting point, then consider property appreciation, maintenance, tax benefits, opportunity cost of down payment, and lifestyle needs."),
    ],
    formula: "Loan amount = home price - down payment. EMI is calculated on loan amount, rate, and tenure. Total rent grows yearly using rent growth.",
    example: "Enter home price, down payment, loan rate, tenure, monthly rent, and rent growth to compare major rent and buy numbers.",
    faqs: [
      faq("Is buying always better than renting?", "No. Buying depends on affordability, location stability, property price, loan cost, maintenance, and how long you plan to stay."),
      faq("Does this include property appreciation?", "No. It focuses on core rent and loan assumptions. Add property appreciation separately when making a final decision."),
    ],
  }),
  "profit-loss": pack({
    title: "Profit/Loss Calculator - Margin and Return",
    description: "Calculate profit, loss, profit margin, and return on cost from cost price, selling price, and quantity.",
    keywords: ["profit loss calculator", "profit margin calculator cost vs selling price", "business profit calculator", "return on cost calculator"],
    applicationCategory: "BusinessApplication",
    sections: [
      section("Calculate true business profit or loss", "This calculator compares cost price and selling price across a quantity to show total profit or loss, profit margin, and return on cost."),
      section("Margin vs return on cost", "Profit margin measures profit as a percentage of sales price. Return on cost measures profit compared with cost. Both help with pricing decisions."),
      section("Use it before changing prices", "Small price changes can strongly affect total profit when quantity is high. Use this tool before discounts, wholesale pricing, or stock clearance decisions."),
    ],
    formula: "Profit = (selling price - cost price) x quantity. Profit margin = profit per unit / selling price x 100.",
    example: "Enter cost price Rs. 1,000, selling price Rs. 1,250, and 100 units to calculate total profit and margin.",
    faqs: [
      faq("What is the difference between margin and markup?", "Margin is profit divided by selling price. Markup is profit divided by cost price."),
      faq("Can this be used for stock trading?", "It can show simple price profit, but stock trading charges are better handled with the Brokerage Calculator."),
    ],
  }),
  "break-even": pack({
    title: "Break-Even Calculator - Units and Sales Needed",
    description: "Find the units and revenue needed to cover fixed costs from price and variable cost per unit.",
    keywords: ["break even point calculator", "break even calculator for small business", "units to break even calculator", "contribution margin calculator"],
    applicationCategory: "BusinessApplication",
    sections: [
      section("Find your break-even point", "Break-even is the point where sales cover fixed and variable costs. This calculator estimates how many units you need to sell and the revenue required."),
      section("Contribution margin is the key", "Each unit sold contributes selling price minus variable cost toward fixed costs. A higher contribution margin lowers the number of units needed to break even."),
      section("Use it for pricing decisions", "Before launching a product, changing price, or increasing fixed costs, use this calculator to see how the sales target changes."),
    ],
    formula: "Break-even units = fixed costs / (selling price per unit - variable cost per unit).",
    example: "Enter Rs. 5,00,000 fixed costs, Rs. 1,000 price, and Rs. 600 variable cost to estimate break-even units.",
    faqs: [
      faq("What if contribution margin is zero or negative?", "The business cannot break even at that price and cost structure. You need to raise price, reduce variable cost, or reduce fixed costs."),
      faq("Does this include taxes and GST?", "No. Add tax effects separately or use the GST and Tax calculators for transaction-level tax estimates."),
    ],
  }),
  tax: pack({
    title: "Tax Calculator - Percentage Tax on Amount",
    description: "Apply a simple tax rate after deductions to estimate tax amount and total with tax.",
    keywords: ["tax percentage calculator", "tax amount calculator", "calculate tax on amount", "deduction and tax calculator"],
    applicationCategory: "BusinessApplication",
    sections: [
      section("Apply tax percentage quickly", "This simple tax calculator subtracts a deduction from the amount, applies a tax percentage, and shows the final total with tax."),
      section("Useful for quick estimates", "Use it for generic tax, surcharge, fee, or percentage-based calculations where you know the taxable amount, deduction, and tax rate."),
      section("Not a full income tax engine", "This calculator is intentionally simple. For Indian old vs new regime comparison, use the Income Tax Calculator."),
    ],
    formula: "Taxable amount = amount - deduction. Tax = taxable amount x tax rate / 100. Total = taxable amount + tax.",
    example: "Enter Rs. 1,00,000 amount, 18 percent rate, and any deduction to calculate tax and total.",
    faqs: [
      faq("Can this calculate income tax slabs?", "No. It applies one flat percentage. Use the Income Tax Calculator for slab-based Indian income tax."),
      faq("Can I use this for GST?", "For GST-inclusive and GST-exclusive calculations, the GST Calculator is more suitable."),
    ],
  }),
  "rate-of-return": pack({
    title: "Rate of Return Calculator - Investment Gain",
    description: "Calculate total return percentage including ending value and income received.",
    keywords: ["rate of return calculator", "investment return calculator", "total return calculator", "return on investment calculator"],
    sections: [
      section("Calculate total investment return", "This calculator measures how much an investment gained or lost after including the ending value and any income received."),
      section("Why income received matters", "Dividends, coupons, rent, or other payouts are part of total return. Ignoring them can understate actual performance."),
      section("Use it for simple comparisons", "Use this for investments with one initial amount and one ending value. For multiple contributions or withdrawals, use XIRR."),
    ],
    formula: "Total return percent = (ending value + income received - initial investment) / initial investment x 100.",
    example: "Enter Rs. 1,00,000 initial investment, Rs. 1,30,000 ending value, and Rs. 5,000 income to calculate total return.",
    faqs: [
      faq("Is rate of return annualized?", "No. This calculator shows total return for the whole period. Use CAGR or XIRR for annualized returns."),
      faq("Can this be used for rental property?", "Yes for a simple total return estimate if you include sale value and rental income, but property expenses should also be considered."),
    ],
  }),
  "bond-yield": pack({
    title: "Bond Yield Calculator - Approximate YTM",
    description: "Estimate approximate bond yield to maturity from face value, price, coupon rate, and years to maturity.",
    keywords: ["bond yield calculator", "yield to maturity calculator", "ytm calculator india", "bond coupon yield calculator"],
    sections: [
      section("Estimate bond yield to maturity", "Bond yield helps compare bonds with different prices and coupons. This calculator estimates approximate YTM using face value, current price, coupon rate, and years to maturity."),
      section("Why price and coupon both matter", "A bond bought below face value may earn both coupon income and maturity gain. A bond bought above face value may have lower yield than its coupon rate."),
      section("Use approximate YTM carefully", "This calculator gives a planning estimate. Actual yield can differ due to payment dates, accrued interest, taxes, liquidity, and exact YTM conventions."),
    ],
    formula: "Approximate YTM = (annual coupon + (face value - price) / years) / ((face value + price) / 2) x 100.",
    example: "Enter Rs. 1,000 face value, Rs. 950 price, 7 percent coupon, and 5 years to maturity to estimate approximate YTM.",
    faqs: [
      faq("Is coupon rate the same as yield?", "No. Coupon is based on face value, while yield also considers the price you pay and maturity gain or loss."),
      faq("Does this include tax on bond interest?", "No. It estimates pre-tax yield. Actual after-tax return depends on your tax treatment."),
    ],
  }),
  "fd-rd": pack({
    title: "FD/RD Calculator - Compare Deposit Maturity",
    description: "Compare fixed deposit and recurring deposit maturity values using rate and tenure.",
    keywords: ["fd rd calculator", "fd vs rd calculator", "fixed deposit recurring deposit calculator", "deposit maturity calculator india"],
    sections: [
      section("Compare FD and RD maturity", "FDs use a one-time deposit while RDs build savings month by month. This calculator estimates both maturity values for the same interest rate and tenure."),
      section("Choosing between FD and RD", "Use FD when you already have a lump sum. Use RD when you want disciplined monthly saving from income."),
      section("Plan conservative savings goals", "The combined maturity view helps plan short-term and medium-term goals using bank deposit assumptions."),
    ],
    formula: "FD maturity uses compound interest. RD maturity compounds monthly deposits over the selected tenure.",
    example: "Enter an FD deposit, RD monthly deposit, interest rate, and tenure to compare maturity values side by side.",
    faqs: [
      faq("Which gives higher returns, FD or RD?", "For the same rate and tenure, an FD on a lump sum usually earns more because the full amount is invested from the start."),
      faq("Are FD and RD returns guaranteed?", "Bank deposit rates are usually fixed for the booked product, but premature closure and tax rules can affect final cash flow."),
    ],
  }),
  "home-loan": pack({
    title: "Home Loan Calculator - EMI and Interest",
    description: "Calculate home loan EMI, total interest, and total repayment for a property purchase.",
    keywords: ["home loan emi calculator", "home loan calculator for 50 lakhs", "housing loan emi calculator india", "home loan interest calculator"],
    sections: [
      section("Estimate home loan affordability", "A home loan is often the largest long-term debt in a household. This calculator estimates EMI, total interest, and total repayment before you commit to a property purchase."),
      section("Why total interest matters", "A lower EMI can look comfortable, but long tenures can create very high total interest. Test both 15-year and 20-year scenarios before choosing."),
      section("Use it with prepayment planning", "After estimating EMI, use the Loan Prepayment Calculator to see how bonus payments or extra principal payments may reduce debt burden."),
    ],
    formula: "Home loan EMI uses the standard reducing-balance EMI formula based on principal, monthly interest rate, and total months.",
    example: "Enter Rs. 50,00,000 home loan, 8.5 percent interest, and 20 years to estimate EMI and total interest.",
    faqs: [
      faq("What EMI is affordable for a home loan?", "A common planning rule is to keep total EMIs within a manageable share of monthly income, but lender eligibility and household expenses matter."),
      faq("Does this include processing fees and insurance?", "No. Add lender fees, insurance, stamp duty, registration, and maintenance separately when planning affordability."),
    ],
  }),
  "car-loan": pack({
    title: "Car Loan Calculator - EMI and Total Interest",
    description: "Calculate car loan EMI, total interest, and repayment before buying a vehicle.",
    keywords: ["car loan emi calculator", "vehicle loan calculator india", "auto loan emi calculator", "car loan interest calculator"],
    sections: [
      section("Plan vehicle affordability", "A car loan adds a fixed EMI plus running costs such as fuel, insurance, maintenance, and depreciation. This calculator estimates loan EMI and interest before purchase."),
      section("Tenure and down payment trade-off", "A larger down payment reduces principal and interest. A longer tenure lowers EMI but can increase total interest."),
      section("Use before dealership financing", "Compare the dealer quote with bank or NBFC offers by changing the interest rate and tenure while keeping loan amount constant."),
    ],
    formula: "Car loan EMI uses principal, monthly interest rate, and total months in the standard EMI formula.",
    example: "Enter Rs. 8,00,000 loan amount, 9.5 percent interest, and 5 years to estimate car loan EMI.",
    faqs: [
      faq("Should I take a longer car loan tenure?", "Only if cash flow requires it. Longer tenure can increase interest and may extend debt beyond the strongest years of vehicle value."),
      faq("Does this include road tax and insurance?", "No. It estimates loan repayment only. Add on-road cost, insurance, service, and fuel separately."),
    ],
  }),
  "education-loan": pack({
    title: "Education Loan Calculator - Student Loan EMI",
    description: "Estimate education loan EMI and total interest for higher studies after repayment starts.",
    keywords: ["education loan emi calculator", "student loan calculator india", "education loan interest calculator", "education loan repayment calculator"],
    sections: [
      section("Estimate student loan repayment", "Education loans can fund higher studies, but repayment after the moratorium period can affect early career cash flow. This calculator estimates EMI and total interest for the repayment tenure."),
      section("Understand moratorium impact", "This calculator focuses on repayment EMI after the selected principal is known. Interest accrued during study or moratorium periods should be considered separately if the lender capitalizes it."),
      section("Tax planning for education loans", "Interest paid on eligible education loans may qualify for Section 80E deduction under the old regime, subject to current rules and documentation."),
    ],
    formula: "Education loan EMI is calculated with the standard reducing-balance EMI formula using loan amount, monthly rate, and repayment months.",
    example: "Enter Rs. 15,00,000 loan amount, 10 percent rate, and 8 years repayment tenure to estimate EMI and total interest.",
    faqs: [
      faq("When does education loan EMI usually start?", "Many education loans start EMI after the moratorium period, but lender rules vary. Check the sanction letter for exact timing."),
      faq("Does this include moratorium interest?", "No. Add any accrued moratorium interest to the principal before using the calculator if your lender capitalizes it."),
    ],
  }),
  "simple-interest": pack({
    title: "Simple Interest Calculator - Principal Rate Time",
    description: "Calculate simple interest and total amount from principal, annual rate, and time.",
    keywords: ["simple interest calculator", "principal rate time calculator", "simple interest formula calculator", "interest calculator online"],
    sections: [
      section("Calculate interest without compounding", "Simple interest is earned only on the original principal. This calculator estimates interest and total amount using principal, rate, and time."),
      section("When simple interest is used", "It is useful for basic loans, informal lending, classroom examples, and quick comparison with compound interest."),
      section("Compare with compounding", "Simple interest grows linearly, while compound interest can grow faster because interest itself earns interest."),
    ],
    formula: "Simple interest = principal x annual rate x years / 100. Total amount = principal + simple interest.",
    example: "Enter Rs. 1,00,000, 8 percent annual interest, and 5 years to calculate simple interest and total amount.",
    faqs: [
      faq("Is simple interest lower than compound interest?", "For the same rate and period, simple interest is usually lower because it does not earn interest on prior interest."),
      faq("Can this be used for bank FDs?", "Most FDs use compounding or payout rules, so the FD or Compound Interest Calculator is more suitable."),
    ],
  }),
  brokerage: pack({
    title: "Brokerage Calculator - Stock Trading Charges",
    description: "Estimate brokerage, taxes, charges, and net profit or loss on a stock trade.",
    keywords: ["brokerage calculator india", "stock trading charges calculator", "net profit after brokerage calculator", "stt gst brokerage calculator"],
    sections: [
      section("Calculate your true trading profit", "The difference between buy and sell price is not the final profit. Brokerage, statutory taxes, and exchange charges reduce the net result."),
      section("Why charges matter for active traders", "Small charges can be meaningful when turnover is high or margins are thin. This calculator estimates gross profit, charges, and net profit or loss."),
      section("Use it before placing a trade", "Enter buy price, sell price, quantity, brokerage percent, and other charge percent to understand the break-even pressure."),
    ],
    formula: "Gross profit = (sell price - buy price) x quantity. Charges = turnover x (brokerage percent + other charges percent) / 100. Net profit = gross profit - charges.",
    example: "Enter buy price Rs. 1,000, sell price Rs. 1,050, 100 shares, and charges to estimate net trading result.",
    faqs: [
      faq("Does this include every exchange charge automatically?", "No. It uses the brokerage and other charge percentages you enter. Broker-specific statutory charges may vary by segment."),
      faq("What are DP charges?", "DP charges are depository participant charges applied on some delivery sell transactions. Add them manually if they apply to your trade."),
    ],
  }),
  nps: pack({
    title: "NPS Calculator - Pension Corpus and Annuity",
    description: "Project National Pension System corpus, lump sum, annuity corpus, and monthly pension estimate.",
    keywords: ["nps calculator india", "national pension system calculator", "nps pension calculator", "nps maturity calculator"],
    sections: [
      section("Estimate your NPS pension corpus", "The National Pension System is a market-linked retirement product. This calculator projects corpus at age 60 and estimates monthly pension from the selected annuity allocation."),
      section("Lump sum and annuity split", "At normal exit, NPS rules can require part of the accumulated pension wealth to be used for annuity when corpus thresholds are crossed. The exact percentage can depend on subscriber category, sector, corpus size, and current exit rules, so this calculator lets you test the annuity allocation instead of assuming one fixed split."),
      section("Use NPS with wider retirement planning", "NPS can support retirement, but annuity rates, market returns, asset allocation, and tax rules should be considered with EPF, PPF, SIPs, and other assets."),
    ],
    formula: "Corpus is estimated from monthly contributions compounded to age 60. Monthly pension = annuity corpus x annuity rate / 100 / 12.",
    example: "Enter Rs. 10,000 monthly contribution, current age 30, 10 percent return, 40 percent annuity allocation, and 6 percent annuity rate to estimate pension.",
    faqs: [
      faq("Do I have to buy an annuity at NPS exit?", "For normal exit above specified corpus limits, NPS exit rules can require part of the accumulated pension wealth to be used for annuity. Check current NPS Trust or PFRDA rules for your sector and corpus size."),
      faq("Can NPS returns be guaranteed?", "No. NPS accumulation is market-linked. The final corpus depends on contributions, asset mix, market performance, and charges."),
    ],
  }),
  "sukanya-samriddhi": pack({
    title: "Sukanya Samriddhi Calculator - SSY Maturity",
    description: "Estimate Sukanya Samriddhi Yojana maturity value for annual deposits, interest rate, deposit years, and maturity period.",
    keywords: ["sukanya samriddhi calculator", "ssy maturity amount calculator", "sukanya samriddhi account calculator", "girl child savings calculator"],
    sections: [
      section("Plan savings for a girl child", "Sukanya Samriddhi Yojana is a government small-savings scheme for a girl child. This calculator estimates maturity amount from annual deposits and interest compounding."),
      section("Deposit and maturity timeline", "The scheme has a long maturity horizon, with deposits allowed for a limited number of years and maturity generally linked to 21 years from account opening, subject to rules."),
      section("Why families use SSY", "SSY is often used for education or marriage planning because it combines disciplined long-term deposits with government-notified interest rates."),
    ],
    formula: "Each year, the calculator adds the annual deposit during deposit years, then compounds the balance at the selected annual rate until maturity.",
    example: "Enter Rs. 1,50,000 annual deposit, 8.2 percent rate, 15 deposit years, and 21 maturity years to estimate SSY maturity value.",
    faqs: [
      faq("What is the maximum SSY deposit in a year?", "The National Savings information lists a maximum of Rs. 1.5 lakh in a financial year, but confirm current scheme rules before depositing."),
      faq("When does an SSY account mature?", "The scheme information states maturity on completion of 21 years from account opening, subject to account rules and allowed exceptions."),
    ],
  }),
  "goal-planner": pack({
    title: "Goal Planner Calculator - Monthly Investment Needed",
    description: "Plan the monthly investment needed to reach a target amount after current savings and expected return.",
    keywords: ["goal planner calculator", "monthly investment required calculator", "financial goal calculator india", "target savings calculator"],
    sections: [
      section("Turn a future goal into a monthly plan", "A target amount is easier to act on when converted into a monthly investment. This calculator estimates the required monthly investment after considering current savings."),
      section("Use it for any money goal", "Plan education, a house down payment, emergency fund, travel, retirement bridge, or business capital by changing the target amount and time period."),
      section("Test conservative assumptions", "Goal planning works best when you check lower return assumptions and higher target amounts. This creates a margin of safety."),
    ],
    formula: "Future gap = target amount - future value of current savings. Monthly investment = future gap / future value factor for Rs. 1 invested monthly.",
    example: "Enter a Rs. 30,00,000 target, Rs. 1,00,000 current savings, 10 percent expected return, and 8 years to estimate monthly investment.",
    faqs: [
      faq("What if the required monthly investment is too high?", "Increase the time period, lower the goal amount, add a lump sum, or use a step-up investment plan as income grows."),
      faq("Can this be used without mutual funds?", "Yes. It is a generic planning calculator. Use an expected return suitable for the product you plan to use."),
    ],
  }),
};
