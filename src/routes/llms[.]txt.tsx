import { createFileRoute } from "@tanstack/react-router";
import { faq, products, services, taller } from "@/content/data";
import { site } from "@/content/site";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () => {
        const body = [
          `# ${site.name}`, "", `> ${site.description}`, "",
          "## Servicios", ...services.items.map((s) => `- ${s.title}: ${s.text}`), "",
          `## ${taller.title}`, ...taller.services.map((s) => `- ${s.title}: ${s.text}`), "",
          "## Herramientas de diagnóstico", ...taller.tools.map((t) => `- ${t.name}: ${t.what} ${t.use}`), "",
          "## Catálogo", `- [Tienda](${site.url}/productos)`, `- [Servicios](${site.url}/servicios)`, `- [Talleres](${site.url}/talleres)`, `- [Envíos](${site.url}/envios)`, `- [Garantías y devoluciones](${site.url}/garantias)`, ...products.map((p) => `- [${p.name}](${site.url}/productos/${p.slug})`), "",
          "## Preguntas frecuentes", ...faq.map((f) => `- ${f.q} ${f.a}`), "",
          "## Enlaces", `- [Términos](${site.url}/terminos)`, `- [Privacidad](${site.url}/privacidad)`, ...Object.entries(site.social).map(([k, v]) => `- [${k}](${v})`),
        ].join("\n");
        return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
      },
    },
  },
});
