import { Link } from "@tanstack/react-router";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { nav, site } from "@/content/site";
import { useCart } from "@/lib/cart";
import { InfoDialog } from "@/components/site/InfoDialog";
import { WhatsAppIcon } from "@/components/site/WhatsAppFloat";

export function Header() {
  const [open, setOpen] = useState(false);
  const { count, setOpen: openCart } = useCart();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link to="/" aria-label={`${site.name} – inicio`} className="shrink-0">
          <img src={site.logo} alt={site.name} width={600} height={164} className="h-10 w-auto md:h-11" />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="rounded-md px-3 py-2 font-display text-sm font-semibold uppercase italic text-primary transition-colors hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <InfoDialog>
            <button type="button" aria-label="Escríbenos por WhatsApp" className="rounded-md p-2 text-whatsapp hover:bg-secondary">
              <WhatsAppIcon className="size-6" />
            </button>
          </InfoDialog>
          <button onClick={() => openCart(true)} aria-label={`Ver pedido (${count} productos)`} className="relative rounded-md p-2 text-primary hover:bg-secondary">
            <ShoppingCart className="size-6" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground">{count}</span>
            )}
          </button>
          <button className="rounded-md p-2 text-primary hover:bg-secondary lg:hidden" aria-label="Menú" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Móvil" className="border-t border-border bg-card lg:hidden">
          <ul className="mx-auto max-w-7xl px-4 py-2">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block py-3 font-display font-semibold uppercase italic text-primary">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
