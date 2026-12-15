import { createFileRoute } from "@tanstack/react-router";
import { Legal } from "@/components/site/Legal";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacidad")({
  head: () => seo({ title: `Política de privacidad y tratamiento de datos | ${site.name}`, description: `Cómo ${site.name} trata tus datos personales conforme a la Ley 1581 de 2012 de Colombia.`, path: "/privacidad" }),
  component: () => (
    <Legal title="Política de privacidad y tratamiento de datos" updated="15 de noviembre de 2026">
      <p>{site.legalName} es responsable del tratamiento de los datos personales que nos entregas, conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.</p>
      <h2>1. Qué datos recogemos</h2>
      <ul>
        <li>Datos que escribes al hacer un pedido: nombre, teléfono, dirección y forma de pago.</li>
        <li>El contenido de tu carrito, guardado solo en tu navegador para que no pierdas el pedido.</li>
      </ul>
      <p>Este sitio no guarda tus datos en servidores propios: al pulsar "Enviar pedido" se abren en WhatsApp para que tú decidas enviarlos. WhatsApp (Meta) trata esos mensajes según su propia política.</p>
      <h2>2. Para qué los usamos</h2>
      <p>Para responder tus consultas, confirmar y entregar pedidos, y prestar garantía. No vendemos ni cedemos tus datos.</p>
      <h2>3. Servicios de terceros</h2>
      <ul>
        <li>WhatsApp: recibe los mensajes que envías.</li>
        <li>Google Fonts: carga las tipografías; puede ver tu dirección IP al descargarlas.</li>
        <li>Instagram, TikTok y Facebook: solo si haces clic en sus enlaces.</li>
        <li>Nuestro proveedor de alojamiento puede registrar datos técnicos (IP, navegador, página visitada) por seguridad y para limitar abusos.</li>
      </ul>
      <h2>4. Cookies</h2>
      <p>No usamos cookies de publicidad. El carrito se guarda en el almacenamiento local de tu navegador y puedes borrarlo en cualquier momento.</p>
      <h2>5. Tus derechos</h2>
      <p>Puedes conocer, actualizar, rectificar y pedir la supresión de tus datos, revocar la autorización y presentar quejas ante la Superintendencia de Industria y Comercio. Escríbenos por WhatsApp{site.email ? ` o a ${site.email}` : ""}.</p>
      <h2>6. Seguridad</h2>
      <p>Aplicamos conexión cifrada (HTTPS), cabeceras de seguridad, validación de datos y límites de peticiones para proteger el sitio.</p>
    </Legal>
  ),
});
