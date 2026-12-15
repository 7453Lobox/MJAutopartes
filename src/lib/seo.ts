import { site } from "@/content/site";

export function seo(o: { title: string; description: string; path: string; image?: string; type?: string }) {
  const url = site.url + o.path;
  const image = site.url + (o.image ?? site.icon);
  return {
    meta: [
      { title: o.title },
      { name: "description", content: o.description },
      { property: "og:title", content: o.title },
      { property: "og:description", content: o.description },
      { property: "og:type", content: o.type ?? "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: site.name },
      { property: "og:locale", content: "es_CO" },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: o.title },
      { name: "twitter:description", content: o.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export const jsonLd = (data: unknown) => ({ type: "application/ld+json", children: JSON.stringify(data) });

export const businessLd = () => ({
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  "@id": site.url + "/#business",
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: site.url + site.logo,
  image: site.url + site.logo,
  priceRange: "$$",
  currenciesAccepted: "COP",
  paymentAccepted: "NEQUI, Transferencia, Efectivo",
  areaServed: "CO",
  ...(site.address ? { address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city, addressCountry: site.country } } : {}),
  ...(site.whatsapp ? { telephone: "+" + site.whatsapp } : {}),
  sameAs: Object.values(site.social),
});
