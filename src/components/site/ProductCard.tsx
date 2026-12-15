import { Link } from "@tanstack/react-router";
import { CircleCheck, Cog, MessageCircleQuestion, Plus } from "lucide-react";
import { compatMessage, waLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { categories, formatCOP, type Product } from "@/content/data";
import { useCart } from "@/lib/cart";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-transform hover:-translate-y-1">
      <Link to="/productos/$slug" params={{ slug: p.slug }} className="grid aspect-[4/3] place-items-center bg-secondary">
        {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="size-full bg-card object-contain p-2" /> : <Cog className="size-16 text-primary/30 transition-transform group-hover:rotate-45" aria-hidden="true" />}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">{categories.find((c) => c.slug === p.category)?.name}</p>
        <h3 className="mt-1 text-lg font-bold text-primary">
          <Link to="/productos/$slug" params={{ slug: p.slug }}>{p.name}</Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
        <p className="mt-3 text-sm"><span className="font-semibold text-primary">Compatible con:</span> {p.compat}</p>
        <p className="mt-1 flex flex-1 items-start gap-1 text-sm font-semibold text-success"><CircleCheck className="mt-0.5 size-4" aria-hidden="true" />{p.stock}</p>
        <span className="mt-4 text-xl font-bold">{formatCOP(p.price)}</span>
        <div className="mt-3 grid gap-2">
          <Button size="sm" variant="hero" onClick={() => add(p.slug)} aria-label={`Agregar ${p.name} al pedido`}><Plus /> Agregar al pedido</Button>
          <Button asChild size="sm" variant="outline"><a href={waLink(compatMessage(p.name))} target="_blank" rel="noopener noreferrer"><MessageCircleQuestion /> ¿Sirve para mi vehículo?</a></Button>
        </div>
      </div>
    </article>
  );
}
