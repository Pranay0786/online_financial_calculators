import { CalculatorDirectory } from "@/components/calculator/CalculatorPage";

export const metadata = {
  title: "Financial Calculators | Online Financial Calculators",
  description: "Browse SIP, EMI, income tax, GST, FD, RD, PPF, EPF, XIRR, NPS, brokerage, and retirement calculators.",
};

export default function CalculatorsIndex() {
  return <CalculatorDirectory />;
}
