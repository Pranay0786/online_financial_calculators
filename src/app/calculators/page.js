import { CalculatorDirectory } from "@/components/calculator/CalculatorPage";
import { calculators } from "@/lib/calculators";
import { calculatorsCollectionJsonLd, pageMetadata } from "@/lib/helpers/seo";

export const metadata = pageMetadata({
  title: "Financial Calculators Directory",
  description:
    "Browse free SIP, EMI, income tax, GST, FD, RD, PPF, EPF, XIRR, NPS, brokerage, loan, salary, and retirement calculators in one place.",
  path: "/calculators",
  keywords: [
    "financial calculators directory",
    "all calculators",
    "investment calculators",
    "loan calculators",
    "tax calculators",
    "retirement calculators",
  ],
});

export default function CalculatorsIndex() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(calculatorsCollectionJsonLd(calculators)),
        }}
      />
      <CalculatorDirectory />
    </>
  );
}
