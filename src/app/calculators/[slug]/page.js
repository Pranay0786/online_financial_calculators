import { notFound } from "next/navigation";
import CalculatorPage from "@/components/calculator/CalculatorPage";
import { calculators, getCalculator } from "@/lib/calculators";
import {
  breadcrumbJsonLd,
  calculatorCanonicalUrl,
  calculatorJsonLd,
  calculatorPath,
  faqJsonLd,
} from "@/lib/helpers/seo";

export function generateStaticParams() {
  return calculators.flatMap((calculator) => [
    { slug: calculator.canonicalSlug },
    { slug: calculator.slug },
  ]);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const calculator = getCalculator(slug);

  if (!calculator) {
    return {
      title: "Calculator not found",
    };
  }

  return {
    title: calculator.seo.title,
    description: calculator.seo.description,
    alternates: {
      canonical: calculatorPath(calculator),
    },
    openGraph: {
      title: calculator.seo.title,
      description: calculator.seo.description,
      url: calculatorCanonicalUrl(calculator),
      type: "website",
    },
  };
}

export default async function CalculatorRoute({ params }) {
  const { slug } = await params;
  const calculator = getCalculator(slug);

  if (!calculator) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            faqJsonLd(calculator),
            breadcrumbJsonLd(calculator),
            calculatorJsonLd(calculator),
          ]),
        }}
      />
      <CalculatorPage calculatorSlug={calculator.slug} />
    </>
  );
}
