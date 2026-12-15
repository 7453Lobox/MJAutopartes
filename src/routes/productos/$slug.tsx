import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CircleCheck, Cog, MessageCircleQuestion, Plus } from "lucide-react";
import { compatMessage, waLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { categories, formatCOP, products } from "@/content/data";
import { site } from "@/content/site";
import { useCart } from "@/lib/cart";
import { jsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/productos/$slug")({
  loader: ({ params }) => {
    const p = products.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData: p }) => (p ? {
    ...seo({ title: `${p.name} | ${site.name}`, description: `${p.description} Precio ${formatCOP(p.price)}. Pide por WhatsApp.`, path: `/productos/${p.slug}`, type: "product" }),
    scripts: [
      jsonLd({ "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, sku: p.slug, ...(p.image ? { image: site.url + p.image } : {}), category: p.category, brand: { "@type": "Brand", name: site.name },
        offers: { "@type": "Offer", price: p.price, priceCurrency: "COP", availability: "https://schema.org/InStock", seller: { "@id": site.url + "/#business" } } }),
      jsonLd({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: site.url + "/" },
        { "@type": "ListItem", position: 2, name: "Tienda", item: site.url + "/productos" },
        { "@type": "ListItem", position: 3, name: p.name },
      ] }),
    ],
  } : {}),
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const { add } = useCart();
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <nav aria-label="Ruta" className="text-sm text-muted-foreground"><Link to="/" className="hover:text-accent">Inicio</Link> / <Link to="/productos" className="hover:text-accent">Tienda</Link> / <span>{p.name}</span></nav>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div className="grid aspect-square place-items-center overflow-hidden rounded-lg bg-secondary">{p.image ? <img src={p.image} alt={p.name} className="size-full bg-card object-contain p-4" /> : <Cog className="size-32 text-primary/30" aria-hidden="true" />}</div>
        <div>
          <p className="font-semibold uppercase tracking-wide text-accent">{categories.find((c) => c.slug === p.category)?.name}</p>
          <h1 className="mt-2 text-display text-4xl text-primary">{p.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{p.description}</p>
          <p className="mt-4"><span className="font-semibold text-primary">Compatible con:</span> {p.compat}</p>
          <p className="mt-1 flex items-center gap-1 font-semibold text-success"><CircleCheck className="size-4" aria-hidden="true" />{p.stock}</p>
          <p className="mt-6 text-3xl font-bold">{formatCOP(p.price)}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="hero" size="xl" onClick={() => add(p.slug)}><Plus /> Agregar al pedido</Button>
            <Button asChild variant="outline" size="xl"><a href={waLink(compatMessage(p.name))} target="_blank" rel="noopener noreferrer"><MessageCircleQuestion /> ¿Sirve para mi vehículo?</a></Button>
          </div>
        </div>
      </div>
    </div>
  );
}
