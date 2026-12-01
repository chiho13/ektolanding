import { guideOrigin, liveTranslationGuides } from "../content/live-translation-guide.js";
import { escapeHtml } from "./seo.js";

export const GUIDE_SEO_MARKER = "<!-- live-translation-guide-seo -->";

// `versions` lists every language version of the page ({ locale, href }), English first when it exists.
export function addGuideSeo(html, guide, versions = liveTranslationGuides, marker = GUIDE_SEO_MARKER) {
  const { locale, title, description, href } = guide;
  const fallback = versions.find((other) => other.locale.code === "en") ?? versions[0];
  const canonical = guideOrigin + href;
  const image = guide.image ? new URL(guide.image, guideOrigin).href : `${guideOrigin}/opengraph.jpeg`;
  const meta = (name, content, attribute = "name") =>
    `<meta ${attribute}="${name}" content="${escapeHtml(content)}" />`;
  const og = (name, content) => meta(`og:${name}`, content, "property");
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: locale.lang,
    mainEntityOfPage: canonical,
    image,
    author: { "@type": "Organization", name: "ekto", url: guideOrigin + locale.path },
    publisher: { "@type": "Organization", name: "ekto", url: `${guideOrigin}/` },
    ...(guide.date && { datePublished: guide.date, dateModified: guide.date }),
  };
  const faq = guide.faqs && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale.lang,
    mainEntity: guide.faqs.map(([question, answer]) => ({
      "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  const jsonLd = (value) => `<script type="application/ld+json">${JSON.stringify(value).replace(/</g, "\\u003c")}</script>`;
  const tags = [
    `<title>${escapeHtml(title)} | ekto</title>`,
    meta("description", description),
    `<link rel="canonical" href="${canonical}" />`,
    ...versions.map((other) =>
      `<link rel="alternate" hreflang="${other.locale.lang}" href="${guideOrigin + other.href}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${guideOrigin + fallback.href}" />`,
    og("type", "article"),
    og("title", title),
    og("description", description),
    og("url", canonical),
    og("image", image),
    og("locale", locale.ogLocale),
    meta("twitter:card", "summary_large_image"),
    meta("twitter:title", title),
    meta("twitter:description", description),
    meta("twitter:image", image),
    jsonLd(article),
    ...(faq ? [jsonLd(faq)] : []),
  ];
  return html.replace(marker, () => tags.join("\n    "));
}
