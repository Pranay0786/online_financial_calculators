import { calculators } from "@/lib/calculators";
import { absoluteUrl, calculatorPath } from "@/lib/helpers/seo";

export default function sitemap() {
  const now = new Date();

  return [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/calculators"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...calculators.map((calculator) => ({
      url: absoluteUrl(calculatorPath(calculator)),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    })),
  ];
}
