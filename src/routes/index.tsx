import { createFileRoute } from "@tanstack/react-router";
import { About, Brands, Contact, Faq, FeaturedProducts, Hero, TrustBar, Services, Stories, Taller } from "@/components/site/Sections";
import { faq, taller } from "@/content/data";
import { site } from "@/content/site";
import { jsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => {
    const s = seo({
      title: `${site.name} | Repuestos y diagnóstico electrónico automotriz`,
      description: "Repuestos automotrices, diagnóstico computarizado, análisis de señales y servicios especializados para talleres. Pide por WhatsApp en MJ Autopartes.",
      path: "/",
    });
    return {
      ...s,
      scripts: [
        jsonLd({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }),
        jsonLd({
          "@context": "https://schema.org", "@type": "OfferCatalog", name: taller.title,
          provider: { "@id": site.url + "/#business" },
          itemListElement: taller.services.map((t) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: t.title, description: t.text } })),
        }),
      ],
    };
  },
  component: Index,
});

function Index() {
  return (
    <>
      <Hero /><About /><Services /><Taller showTools={false} showServiceImages /><Brands /><FeaturedProducts /><TrustBar /><Stories /><Faq /><Contact />
    </>
  );
}
