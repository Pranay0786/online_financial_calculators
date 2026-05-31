import { CalculatorDirectory } from "@/components/calculator/CalculatorPage";
import { pageMetadata } from "@/lib/helpers/seo";

export const metadata = pageMetadata({
  title: "Free Financial Calculators for SIP, EMI, Tax, FD and Retirement",
  description:
    "Use free online financial calculators for SIP, EMI, GST, income tax, FD, RD, PPF, compound interest, retirement, loans, and mutual fund planning.",
  path: "/",
  keywords: [
    "financial calculators",
    "online financial calculators",
    "SIP calculator",
    "EMI calculator",
    "income tax calculator",
    "GST calculator",
  ],
});

export default function Home() {
  return <CalculatorDirectory />;
}
