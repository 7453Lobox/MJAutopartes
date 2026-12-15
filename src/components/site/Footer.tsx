import { Link } from "@tanstack/react-router";
import { nav, site } from "@/content/site";
import { Social } from "./Social";
import { InfoDialog } from "@/components/site/InfoDialog";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <div className="inline-block rounded-md bg-card p-3">
            <img src={site.logo} alt={site.name} width={600} height={164} loading="lazy" className="h-12 w-auto" />
          </div>
          <p className="mt-4 max-w-xs text-sm text-ink-foreground/75">{site.description}</p>
          <Social className="mt-5" />
        </div>
        <nav aria-label="Pie de página">
          <h2 className="text-display text-lg text-accent">Navegación</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {nav.map((n) => <li key={n.href}><a href={n.href} className="hover:text-accent">{n.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="text-display text-lg text-accent">Contacto</h2>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/85">
            <li>Dirección: {site.address || "Próximamente"}</li>
            <li>WhatsApp: <InfoDialog number={site.whatsappContact}><button type="button" className="hover:text-accent">{site.phoneDisplay}</button></InfoDialog></li>
            <li>Correo: <a href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a></li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <li><Link to="/terminos" className="underline-offset-4 hover:text-accent hover:underline">Términos y condiciones</Link></li>
            <li><Link to="/privacidad" className="underline-offset-4 hover:text-accent hover:underline">Política de privacidad</Link></li>
            <li><Link to="/envios" className="underline-offset-4 hover:text-accent hover:underline">Política de envíos y entregas</Link></li>
            <li><Link to="/garantias" className="underline-offset-4 hover:text-accent hover:underline">Garantías y devoluciones</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-ink-foreground/60 md:flex-row">
          <p>© {year} {site.legalName}. Todos los derechos reservados.</p>
          <p>{site.credit.prefix} <a href={site.credit.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{site.credit.text}</a></p>
        </div>
      </div>
    </footer>
  );
}
