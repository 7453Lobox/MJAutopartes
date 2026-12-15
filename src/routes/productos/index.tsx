import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { ProductCard } from "@/components/site/ProductCard";
import { Input } from "@/components/ui/input";
import { categories, products } from "@/content/data";
import { site } from "@/content/site";
import { jsonLd, seo } from "@/lib/seo";

const search = z.object({ cat: z.enum(["electricos", "suspension"]).optional() });

export const Route = createFileRoute("/productos/")({
  validateSearch: search,
  head: () => ({
    ...seo({ title: `Tienda de repuestos | ${site.name}`, description: "Repuestos eléctricos y de suspensión: inyectores, sensores, bobinas, alternadores, amortiguadores y más. Cotiza por WhatsApp.", path: "/productos" }),
    scripts: [jsonLd({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/productos/${p.slug}`, name: p.name })) })],
  }),
  component: Catalog,
});

function Catalog() {
  const { cat } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase().slice(0, 60);
  const list = products.filter((p) => (!cat || p.category === cat) && (!term || `${p.name} ${p.description}`.toLowerCase().includes(term)));
  const chip = (active: boolean) => `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-border"}`;
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <h1 className="text-display text-4xl text-primary md:text-5xl">Tienda de repuestos</h1>
      <p className="mt-2 text-muted-foreground">Compra online con envío rápido y respaldo técnico. Si dudas de la compatibilidad, te asesoramos antes de pagar.</p>
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <button className={chip(!cat)} onClick={() => navigate({ search: {} })}>Todos</button>
          {categories.map((c) => <button key={c.slug} className={chip(cat === c.slug)} onClick={() => navigate({ search: { cat: c.slug } })}>{c.name}</button>)}
        </div>
        <Input type="search" placeholder="Buscar repuesto..." aria-label="Buscar repuesto" maxLength={60} value={q} onChange={(e) => setQ(e.target.value)} className="md:max-w-xs" />
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      {list.length === 0 && <p className="py-16 text-center text-muted-foreground">No encontramos repuestos con esa búsqueda.</p>}
    </div>
  );
}
