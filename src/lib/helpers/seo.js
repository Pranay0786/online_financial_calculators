export const siteUrl = "https://example.com";

export function canonicalSlug(slug) {
  return slug.endsWith("-calculator") ? slug : `${slug}-calculator`;
}

export function legacySlug(slug) {
  return slug.endsWith("-calculator") ? slug.replace(/-calculator$/, "") : slug;
}

export function calculatorPath(calculator) {
  return `/calculators/${calculator.canonicalSlug || canonicalSlug(calculator.slug)}`;
}

export function calculatorCanonicalUrl(calculator) {
  return `${siteUrl}${calculatorPath(calculator)}`;
}

export function faqJsonLd(calculator) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: calculator.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function breadcrumbJsonLd(calculator) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Financial Calculators",
        item: `${siteUrl}/calculators`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: calculator.title,
        item: calculatorCanonicalUrl(calculator),
      },
    ],
  };
}

export function calculatorJsonLd(calculator) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: calculator.title,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    description: calculator.shortDescription,
    url: calculatorCanonicalUrl(calculator),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };
}
