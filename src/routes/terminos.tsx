import { createFileRoute } from "@tanstack/react-router";
import { Legal } from "@/components/site/Legal";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terminos")({
  head: () => seo({ title: `Términos y condiciones | ${site.name}`, description: `Condiciones de uso del sitio, pedidos por WhatsApp, precios, garantías y devoluciones de ${site.name}.`, path: "/terminos" }),
  component: () => (
    <Legal title="Términos y condiciones" updated="15 de noviembre de 2026">
      <p>Estos términos regulan el uso del sitio {site.url} de {site.legalName} ("nosotros"). Al usar el sitio aceptas estas condiciones.</p>
      <h2>1. Información del sitio</h2>
      <p>El contenido es informativo. Precios, fotos y disponibilidad pueden cambiar sin previo aviso y se confirman al momento del pedido.</p>
      <h2>2. Pedidos</h2>
      <p>Los pedidos se envían por WhatsApp. Un pedido solo queda en firme cuando confirmamos disponibilidad, precio final, forma de pago y entrega. Podemos rechazar pedidos con datos incompletos o falsos.</p>
      <h2>3. Precios y pagos</h2>
      <p>Los precios están en pesos colombianos (COP) e incluyen los impuestos aplicables salvo que se indique otra cosa. Aceptamos NEQUI, transferencia y efectivo u otros medios acordados.</p>
      <h2>4. Garantía y devoluciones</h2>
      <p>Los productos tienen la garantía legal prevista en la Ley 1480 de 2011 (Estatuto del Consumidor). La garantía no cubre daños por instalación incorrecta, mal uso o fallas eléctricas ajenas al repuesto. Para ejercer el derecho de retracto o solicitar garantía, contáctanos por WhatsApp con tu comprobante.</p>
      <h2>5. Servicios de diagnóstico</h2>
      <p>Los diagnósticos se basan en las pruebas realizadas con nuestros equipos en el momento del servicio. Los resultados dependen del estado del vehículo y pueden requerir pruebas adicionales.</p>
      <h2>6. Uso permitido</h2>
      <ul>
        <li>Está prohibido extraer contenido de forma automatizada (raspado, robots, minería de datos o entrenamiento de inteligencia artificial) sin autorización escrita.</li>
        <li>Está prohibido intentar vulnerar la seguridad del sitio, enviar código malicioso o sobrecargarlo con peticiones.</li>
      </ul>
      <h2>7. Propiedad intelectual</h2>
      <p>La marca {site.name}, logos, textos y fotos son de nuestra propiedad o de sus titulares. Las marcas de fabricantes se mencionan solo para indicar compatibilidad.</p>
      <h2>8. Ley aplicable</h2>
      <p>Estos términos se rigen por las leyes de la República de Colombia.</p>
    </Legal>
  ),
});
