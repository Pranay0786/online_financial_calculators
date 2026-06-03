export const siteName = "Online Financial Calculators";
export const organizationName = "Online Financial Calculators";
export const siteDescription =
  "Free online financial calculators for SIP, EMI, FD, RD, PPF, EPF, GST, income tax, retirement, mutual funds, loans, and business planning.";

function normalizeSiteUrl(url) {
  return (url || "https://online-calculators.vercel.app").replace(/\/+$/, "");
}

export const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export function canonicalSlug(slug) {
  return slug.endsWith("-calculator") ? slug : `${slug}-calculator`;
}

export function legacySlug(slug) {
  return slug.endsWith("-calculator") ? slug.replace(/-calculator$/, "") : slug;
}

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function calculatorPath(calculator) {
  return `/calculators/${calculator.canonicalSlug || canonicalSlug(calculator.slug)}`;
}

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function calculatorCanonicalUrl(calculator) {
  return absoluteUrl(calculatorPath(calculator));
}

export function categoryPath(category) {
  return `/calculators#${slugify(category)}-calculators`;
}

export function pageMetadata({ title, description = siteDescription, path = "/", keywords = [] }) {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export function calculatorMetadata(calculator) {
  return pageMetadata({
    title: calculator.seo.title,
    description: calculator.seo.description,
    path: calculatorPath(calculator),
    keywords: calculator.seo.keywords,
  });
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
        name: siteName,
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Financial Calculators",
        item: absoluteUrl("/calculators"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: calculator.title,
        item: calculatorCanonicalUrl(calculator),
      },
    ],
  };
}

export function calculatorJsonLd(calculator) {
  const schema = calculator.schema || {};

  return {
    "@context": "https://schema.org",
    "@type": schema.type || "SoftwareApplication",
    name: schema.name || calculator.title,
    applicationCategory: schema.applicationCategory || "FinanceApplication",
    operatingSystem: "Web",
    description: schema.description || calculator.seo.description || calculator.shortDescription,
    url: calculatorCanonicalUrl(calculator),
    browserRequirements: "Requires JavaScript for live input updates.",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
  };
}

export function articleJsonLd(calculator) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: calculator.seo.title,
    description: calculator.seo.description,
    keywords: calculator.seo.keywords,
    inLanguage: "en-IN",
    mainEntityOfPage: calculatorCanonicalUrl(calculator),
    about: calculator.title,
    author: {
      "@type": "Organization",
      name: organizationName,
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: organizationName,
      url: siteUrl,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: organizationName,
    url: siteUrl,
    logo: absoluteUrl("/favicon.ico"),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
    description: siteDescription,
  };
}

export function calculatorsCollectionJsonLd(calculators) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Financial Calculators",
    description: siteDescription,
    url: absoluteUrl("/calculators"),
    hasPart: calculators.map((calculator) => ({
      "@type": "WebApplication",
      name: calculator.title,
      url: calculatorCanonicalUrl(calculator),
      applicationCategory: "FinanceApplication",
    })),
  };
}
