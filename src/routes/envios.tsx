import { createFileRoute } from "@tanstack/react-router";
import { Legal } from "@/components/site/Legal";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/envios")({
  head: () => seo({ title: `Política de envíos y entregas | ${site.name}`, description: `Tiempos de entrega de ${site.name}: 24-48 horas en el Valle del Cauca y 2-4 días hábiles en el resto de Colombia. Transportadoras y costos.`, path: "/envios" }),
  component: () => (
    <Legal title="Política de envíos y entregas" updated="18 de noviembre de 2026">
      <p>Esta política aplica a las compras hechas en {site.url} y por WhatsApp a {site.legalName}, de acuerdo con la Ley 1480 de 2011 (Estatuto del Consumidor) y el Decreto 1074 de 2015 sobre comercio electrónico.</p>
      <h2>1. Cobertura</h2>
      <p>Despachamos a La Unión, todo el Valle del Cauca y cualquier ciudad o municipio de Colombia con cobertura de nuestras transportadoras aliadas.</p>
      <h2>2. Tiempos de entrega</h2>
      <ul>
        <li><strong>La Unión y Valle del Cauca:</strong> 24 a 48 horas hábiles.</li>
        <li><strong>Resto del país:</strong> 2 a 4 días hábiles.</li>
        <li>Los tiempos cuentan desde la confirmación del pago. Zonas rurales o de difícil acceso pueden tardar más; te lo informamos antes de despachar.</li>
      </ul>
      <h2>3. Transportadoras</h2>
      <p>Trabajamos con Servientrega, Interrapidísimo, Coordinadora y Envía, entre otras. Al despachar te enviamos por WhatsApp el número de guía para rastrear el pedido.</p>
      <h2>4. Costo del envío</h2>
      <p>El valor del flete depende del destino, el peso y el tamaño del paquete. Te lo informamos antes de confirmar el pedido. Las entregas locales en La Unión pueden tener costo reducido o ser gratuitas según el monto.</p>
      <h2>5. Recepción del pedido</h2>
      <ul>
        <li>Revisa el paquete frente al mensajero. Si llega abierto, golpeado o mojado, déjalo anotado en la guía y escríbenos el mismo día con fotos.</li>
        <li>Verifica que la referencia corresponda a la pedida antes de instalar el repuesto.</li>
      </ul>
      <h2>6. Retrasos y novedades</h2>
      <p>No respondemos por retrasos causados por la transportadora, el clima, paros u otros casos de fuerza mayor, pero te acompañamos en el reclamo. Si la dirección es incorrecta o nadie recibe, el reenvío puede tener un costo adicional.</p>
      <h2>7. Contacto</h2>
      <p>Para cualquier novedad con tu envío escríbenos por WhatsApp con tu número de pedido o de guía.</p>
    </Legal>
  ),
});
