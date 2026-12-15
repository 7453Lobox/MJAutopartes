import { createFileRoute } from "@tanstack/react-router";
import { Wrench } from "lucide-react";
import { DiagnosisCta, Services } from "@/components/site/Sections";
import { clientServices } from "@/content/data";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/servicios")({
  head: () => seo({ title: `Servicios para tu vehículo | ${site.name}`, description: "Diagnóstico computarizado, transmisiones automáticas, sistema eléctrico, inyección y mecánica multimarca en el Valle del Cauca. Agenda por WhatsApp.", path: "/servicios" }),
  component: ServiciosPage,
});

function ServiciosPage() {
  return (
    <>
      <header className="bg-ink px-4 py-16 text-center text-ink-foreground">
        <h1 className="text-display text-4xl md:text-6xl">{clientServices.title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-foreground/80">{clientServices.subtitle}</p>
        <DiagnosisCta light />
      </header>
      <Services />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <ul className="grid gap-6 md:grid-cols-3">
          {clientServices.extra.map((s) => (
            <li key={s.title} className="rounded-lg border border-border bg-card p-6 shadow-card">
              <Wrench className="size-8 text-accent" aria-hidden="true" />
              <h2 className="mt-3 text-xl font-bold text-primary">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ul>
        <DiagnosisCta />
      </section>
    </>
  );
}
