import { Link } from "@tanstack/react-router";
import { BatteryCharging, Check, CheckCheck, Cpu, Fuel, Headset, Stethoscope, Timer, Undo2, Wrench, Zap, MapPin, Mail, Phone, Truck, ShieldCheck, BadgeCheck } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { about, brands, faq, hero, products, services, stories, taller, trustBar, whyUs } from "@/content/data";
import { site } from "@/content/site";
import { InfoDialog } from "@/components/site/InfoDialog";
import { DiagnosisDialog } from "@/components/site/DiagnosisDialog";
import { PhotoDialog } from "@/components/site/PhotoDialog";
import { ProductCard } from "./ProductCard";
import { Social } from "./Social";

const icons: Record<string, typeof Zap> = { battery: BatteryCharging, fuel: Fuel, zap: Zap, cpu: Cpu, stethoscope: Stethoscope, undo: Undo2, check: CheckCheck, timer: Timer, headset: Headset, truck: Truck, shield: ShieldCheck, wrench: Wrench, badge: BadgeCheck };

function Heading({ badge, title, subtitle, light }: { badge?: string; title: string; subtitle?: string; light?: boolean }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {badge && <span className="inline-block skew-tag bg-accent px-4 py-1 text-xs font-bold uppercase tracking-widest text-accent-foreground"><span className="inline-block unskew">{badge}</span></span>}
      <h2 className={`mt-4 text-display text-3xl md:text-5xl ${light ? "text-ink-foreground" : "text-primary"}`}>{title}</h2>
      {subtitle && <p className={`mt-4 text-lg ${light ? "text-ink-foreground/80" : "text-muted-foreground"}`}>{subtitle}</p>}
    </div>
  );
}

function Section({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return <section id={id} className={`py-20 md:py-28 ${className}`}><div className="mx-auto max-w-7xl px-4">{children}</div></section>;
}

export function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % hero.slides.length), 4000); return () => clearInterval(t); }, []);
  return (
    <section id="Inicio" className="relative isolate flex min-h-[88vh] items-center overflow-hidden bg-ink">
      <video className="absolute inset-0 -z-20 size-full object-cover" src={hero.video} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-hero" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div className="animate-fade-up">
          <p className="inline-block skew-tag bg-accent px-4 py-1 text-sm font-bold uppercase tracking-widest text-accent-foreground"><span className="inline-block unskew">{hero.badge}</span></p>
          <h1 className="mt-6 text-display text-4xl leading-[1.05] text-ink-foreground md:text-6xl">{hero.title}</h1>
          <p className="mt-6 max-w-xl text-lg text-ink-foreground/85">{hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <DiagnosisDialog><Button variant="hero" size="xl">Agendar Diagnóstico</Button></DiagnosisDialog>
            <Button asChild variant="heroOutline" size="xl"><Link to="/productos">Ir a la Tienda</Link></Button>
          </div>
        </div>
        <div className="relative hidden aspect-square md:block">
          {hero.slides.map((src, n) => (
            <img key={src} src={src} alt="" aria-hidden="true" loading={n === 0 ? "eager" : "lazy"} fetchPriority={n === 0 ? "high" : "auto"}
              className={`absolute inset-0 size-full object-contain drop-shadow-2xl transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="Nosotros">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <img src={about.image} alt={`Equipo y taller de ${site.name}`} loading="lazy" className="w-full rounded-lg" />
        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-accent">{about.badge}</span>
          <h2 className="mt-2 text-display text-4xl text-primary md:text-5xl">{about.title}</h2>
          {about.paragraphs.map((p) => <p key={p} className="mt-4 text-lg text-muted-foreground">{p}</p>)}
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {about.features.map((f) => <li key={f} className="flex items-center gap-2 font-medium"><Check className="size-5 text-accent" />{f}</li>)}
          </ul>
          <dl className="mt-8 grid grid-cols-3 gap-4">
            {about.stats.map((s) => (
              <div key={s.label} className="rounded-lg bg-primary p-4 text-center text-primary-foreground">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-display text-3xl text-accent">{s.number.toLocaleString("es-CO")}{s.suffix}</dd>
                <dd className="mt-1 text-xs">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function Services() {
  return (
    <Section id="Servicios" className="bg-secondary">
      <Heading badge="Servicios" title={services.title} subtitle={services.subtitle} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.items.map((s) => (
          <PhotoDialog key={s.title} image={s.image} title={s.title} description={s.text}>
            <article className="cursor-pointer overflow-hidden rounded-lg bg-card shadow-card transition-[scale,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:shadow-[0_0_24px_var(--primary)] hover:shadow-primary focus-visible:scale-105 focus-visible:shadow-[0_0_24px_var(--primary)] focus-visible:shadow-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100">
              <img src={s.image} alt={s.title} loading="lazy" width={1248} height={832} className="aspect-[4/3] w-full object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </div>
            </article>
          </PhotoDialog>
        ))}
      </div>
    </Section>
  );
}

export function Taller({ showTools = true, showServiceImages = false }: { showTools?: boolean; showServiceImages?: boolean }) {
  return (
    <Section id="ServiciosTalleres" className="bg-ink text-ink-foreground">
      <Heading badge="Para talleres" title={taller.title} subtitle={taller.subtitle} light />
      <ol className="grid gap-4 md:grid-cols-5">
        {taller.services.map((s, n) => {
          const card = (
            <li key={s.title} className={showServiceImages ? "cursor-pointer overflow-hidden rounded-lg border border-ink-foreground/15 transition-[scale,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:shadow-[0_0_24px_rgba(255,255,255,0.3)] focus-visible:scale-105 focus-visible:shadow-[0_0_24px_rgba(255,255,255,0.3)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100" : "rounded-lg border border-ink-foreground/15 p-5"}>
              {showServiceImages && <img src={s.image} alt={s.title} loading="lazy" width={1248} height={702} className="aspect-[4/3] w-full object-cover" />}
              <div className={showServiceImages ? "p-4 pt-3" : undefined}>
                <span className="text-display text-3xl text-accent">0{n + 1}</span>
                <h3 className="mt-2 font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-foreground/75">{s.text}</p>
              </div>
            </li>
          );
          return showServiceImages
            ? <PhotoDialog key={s.title} image={s.image} title={s.title} description={s.text}>{card}</PhotoDialog>
            : card;
        })}
      </ol>
      {showTools && <>
      <h3 className="mt-20 text-center text-display text-2xl text-accent md:text-3xl">Nuestras herramientas de diagnóstico</h3>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {taller.tools.map((t) => (
          <PhotoDialog key={t.name} image={t.image} title={t.name} description={`${t.what} Características: ${t.features} ¿Para qué sirve?: ${t.use}`}>
            <article className="cursor-pointer flex flex-col overflow-hidden rounded-lg bg-card text-card-foreground transition-[scale,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:shadow-[0_0_24px_rgba(255,255,255,0.3)] focus-visible:scale-105 focus-visible:shadow-[0_0_24px_rgba(255,255,255,0.3)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100 motion-reduce:transition-none">
              <img src={t.image} alt={`${t.name}: ${t.what}`} loading="lazy" className="aspect-[4/3] w-full bg-card object-cover" />
              <div className="flex flex-1 flex-col p-4 pt-3">
                <h4 className="text-lg font-bold text-primary">{t.name}</h4>
                <p className="text-sm font-semibold text-accent">{t.what}</p>
                <dl className="mt-2 space-y-2 text-sm">
                  <div><dt className="font-semibold">Características</dt><dd className="text-muted-foreground">{t.features}</dd></div>
                  <div><dt className="font-semibold">¿Para qué sirve?</dt><dd className="text-muted-foreground">{t.use}</dd></div>
                </dl>
              </div>
            </article>
          </PhotoDialog>
        ))}
      </div>
      </>}
      <div className="mt-12 text-center">
        <DiagnosisDialog><Button variant="whatsapp" size="xl">Solicitar servicio por WhatsApp</Button></DiagnosisDialog>
      </div>
    </Section>
  );
}

export function Brands() {
  const midpoint = Math.ceil(brands.items.length / 2);
  const rows = [
    { items: brands.items.slice(0, midpoint), animation: "animate-marquee" },
    { items: brands.items.slice(midpoint), animation: "animate-marquee-reverse" },
  ];
  return (
    <section id="brands" className="overflow-hidden bg-primary py-20">
      <div className="mx-auto max-w-7xl px-4"><Heading badge={brands.badge} title={brands.title} subtitle={brands.subtitle} light /></div>
      <div className="space-y-6">
        {rows.map((row) => (
          <div key={row.animation} className={`flex w-max ${row.animation}`}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex gap-6 pr-6" aria-hidden={copy === 1}>
                {row.items.map((b) => (
                  <div key={b.name} className="grid h-24 w-40 place-items-center rounded-lg bg-card p-2 transition-[scale,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:shadow-[0_0_24px_var(--accent)] motion-reduce:transform-none motion-reduce:transition-none">
                    <img src={b.image} alt={copy === 0 ? b.name : ""} loading="lazy" className="max-h-full max-w-full object-contain" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stories() {
  return (
    <Section id="success-stories">
      <Heading badge={stories.badge} title={stories.title} subtitle={stories.subtitle} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stories.items.map((s) => (
          <PhotoDialog key={s.title} image={s.image} title={s.title} description={`Problema: ${s.problem} Solución: ${s.solution} Resultado: ${s.result}`}>
            <article className="cursor-pointer overflow-hidden rounded-lg border border-border bg-card shadow-card transition-[scale,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:shadow-[0_0_24px_var(--primary)] hover:shadow-primary focus-visible:scale-105 focus-visible:shadow-[0_0_24px_var(--primary)] focus-visible:shadow-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100">
              <img src={s.image} alt={s.title} loading="lazy" width={1248} height={832} className="aspect-video w-full object-cover" />
              <div className="space-y-2 p-5 text-sm">
                <h3 className="text-lg font-bold text-primary">{s.title}</h3>
                <p><strong>Problema:</strong> {s.problem}</p>
                <p><strong>Solución:</strong> {s.solution}</p>
                <p><strong className="text-accent">Resultado:</strong> {s.result}</p>
              </div>
            </article>
          </PhotoDialog>
        ))}
      </div>
    </Section>
  );
}

export function WhyUs({ image = whyUs.image }: { image?: string }) {
  return (
    <Section id="why-us" className="bg-secondary">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-accent">{whyUs.badge}</span>
          <h2 className="mt-2 text-display text-4xl text-primary md:text-5xl">{whyUs.title}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{whyUs.subtitle}</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {whyUs.items.map((f) => {
              const I = icons[f.icon] ?? Check;
              return (
                <li key={f.title} className="flex gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground"><I className="size-5" /></span>
                  <div><h3 className="font-bold text-primary">{f.title}</h3><p className="text-sm text-muted-foreground">{f.text}</p></div>
                </li>
              );
            })}
          </ul>
        </div>
        <img src={image} alt="Técnico realizando diagnóstico automotriz" loading="lazy" className="w-full rounded-lg" />
      </div>
    </Section>
  );
}

export function TrustBar() {
  return (
    <section aria-label="Compra segura" className="bg-primary text-primary-foreground">
      <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {trustBar.map((t) => {
          const I = icons[t.icon] ?? Check;
          return (
            <li key={t.title} className="flex gap-4">
              <I className="size-10 shrink-0 text-accent" aria-hidden="true" />
              <div><h3 className="font-bold">{t.title}</h3><p className="mt-1 text-sm text-primary-foreground/80">{t.text}</p></div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function DiagnosisCta({ light }: { light?: boolean }) {
  return (
    <div className="mt-12 text-center">
      <DiagnosisDialog><Button variant={light ? "hero" : "whatsapp"} size="xl">Agendar Diagnóstico</Button></DiagnosisDialog>
    </div>
  );
}

export function FeaturedProducts() {
  return (
    <Section id="Productos">
      <Heading badge="Catálogo" title="Repuestos destacados" subtitle="Agrega al pedido y envíalo por WhatsApp en segundos." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{products.slice(0, 8).map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      <div className="mt-10 text-center"><Button asChild variant="hero" size="xl"><Link to="/productos">Ver catálogo completo</Link></Button></div>
    </Section>
  );
}

export function Faq() {
  return (
    <Section id="FAQ" className="bg-secondary">
      <Heading badge="FAQ" title="Preguntas frecuentes" />
      <Accordion type="single" collapsible className="mx-auto max-w-3xl rounded-lg bg-card px-6 shadow-card">
        {faq.map((f, n) => (
          <AccordionItem key={f.q} value={`f${n}`}>
            <AccordionTrigger className="text-left text-base font-semibold text-primary">{f.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="Contacto">
      <Heading badge="Contacto" title="Hablemos de tu vehículo" subtitle="Escríbenos por WhatsApp y te asesoramos con el repuesto o diagnóstico que necesitas." />
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
        {[
          { I: MapPin, t: "Dirección", v: site.address, href: site.mapsUrl, ext: true },
          { I: Phone, t: "WhatsApp", v: site.phoneDisplay, href: "", ext: true },
          { I: Mail, t: "Correo", v: site.email, href: `mailto:${site.email}`, ext: false },
        ].map(({ I, t, v, href, ext }) => {
          const cls = "block w-full rounded-lg border border-border bg-card p-6 text-center shadow-card transition-transform duration-300 hover:scale-105";
          const inner = (<><I className="mx-auto size-8 text-accent" /><h3 className="mt-3 font-bold text-primary">{t}</h3><p className="mt-1 break-words text-sm text-muted-foreground">{v}</p></>);
          return t === "WhatsApp"
            ? <InfoDialog key={t} number={site.whatsappContact}><button type="button" className={cls}>{inner}</button></InfoDialog>
            : <a key={t} href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cls}>{inner}</a>;
        })}
      </div>
      <div className="mt-10 flex flex-col items-center gap-6">
        <DiagnosisDialog><Button variant="whatsapp" size="xl">Escribir por WhatsApp</Button></DiagnosisDialog>
        <Social className="text-primary" />
      </div>
    </Section>
  );
}
