import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/content/data";
import { site } from "@/content/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = ["/", "/servicios", "/talleres", "/productos", ...products.map((p) => `/productos/${p.slug}`), "/terminos", "/privacidad", "/envios", "/garantias"];
        const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site.url}${p}</loc></url>`).join("\n")}\n</urlset>`;
        return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
