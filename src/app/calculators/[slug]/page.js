import { notFound, permanentRedirect } from "next/navigation";
import CalculatorPage from "@/components/calculator/CalculatorPage";
import { calculators, getCalculator } from "@/lib/calculators";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  calculatorJsonLd,
  calculatorMetadata,
  calculatorPath,
  faqJsonLd,
} from "@/lib/helpers/seo";

export function generateStaticParams() {
  return calculators.map((calculator) => ({ slug: calculator.canonicalSlug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const calculator = getCalculator(slug);

  if (!calculator) {
    return {
      title: "Calculator not found",
    };
  }

  return calculatorMetadata(calculator);
}

export default async function CalculatorRoute({ params }) {
  const { slug } = await params;
  const calculator = getCalculator(slug);

  if (!calculator) notFound();

  if (slug !== calculator.canonicalSlug) {
    permanentRedirect(calculatorPath(calculator));
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            faqJsonLd(calculator),
            breadcrumbJsonLd(calculator),
            calculatorJsonLd(calculator),
            articleJsonLd(calculator),
          ]),
        }}
      />
      <CalculatorPage calculatorSlug={calculator.slug} />
    </>
  );
}
