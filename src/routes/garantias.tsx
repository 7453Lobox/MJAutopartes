import { createFileRoute } from "@tanstack/react-router";
import { Legal } from "@/components/site/Legal";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/garantias")({
  head: () => seo({ title: `Política de garantías y devoluciones | ${site.name}`, description: `Garantía legal, derecho de retracto y condiciones especiales para repuestos eléctricos y sensores en ${site.name}.`, path: "/garantias" }),
  component: () => (
    <Legal title="Política de garantías y devoluciones" updated="18 de noviembre de 2026">
      <p>{site.legalName} respeta los derechos del consumidor de la Ley 1480 de 2011 (Estatuto del Consumidor). Esta política explica cómo pedir una garantía, un cambio o una devolución.</p>
      <h2>1. Garantía legal</h2>
      <p>Todos nuestros repuestos tienen garantía por defectos de fabricación. El tiempo de garantía depende del producto y del fabricante, y se informa en la factura o al confirmar el pedido. Si no se indica, aplica el término legal.</p>
      <h2>2. Derecho de retracto (compras online)</h2>
      <p>Según el artículo 47 de la Ley 1480, en compras a distancia tienes 5 días hábiles desde la entrega para retractarte. El producto debe estar <strong>sin instalar, sin uso, con su empaque original, sellos y accesorios completos</strong>. Los costos de transporte de la devolución corren por tu cuenta. El dinero se devuelve en un plazo máximo de 30 días calendario.</p>
      <h2>3. Reversión del pago</h2>
      <p>Si pagaste por medios electrónicos (PSE o tarjeta) puedes pedir la reversión del pago en los casos del artículo 51 de la Ley 1480 (fraude, operación no solicitada, producto no recibido o diferente al pedido), dentro de los 5 días hábiles siguientes.</p>
      <h2>4. Repuestos eléctricos y sensores (condiciones especiales)</h2>
      <p>Las piezas eléctricas y electrónicas (sensores, módulos, bobinas, relés, inyectores, reguladores, alternadores, motores de arranque, ECU, etc.) pueden dañarse por fallas del sistema eléctrico del vehículo o por una mala instalación, no por defecto de fabricación. Por eso:</p>
      <ul>
        <li><strong>Validación técnica obligatoria:</strong> toda reclamación se revisa con prueba en banco y equipos de diagnóstico (osciloscopio, simuladores) en nuestro taller antes de aprobar un cambio.</li>
        <li><strong>Sin devolución si fue mal instalado:</strong> no cubrimos piezas instaladas incorrectamente, por personal no calificado, con conexiones alteradas, cortocircuitos, picos de voltaje, polaridad invertida o humedad.</li>
        <li><strong>Diagnóstico previo:</strong> recomendamos diagnosticar el vehículo antes de comprar. Un repuesto eléctrico comprado sin diagnóstico que no resuelve la falla no se considera defectuoso.</li>
        <li>Las piezas eléctricas <strong>no tienen derecho de retracto una vez instaladas o con el sello abierto</strong>.</li>
        <li>Si la pieza resulta defectuosa, la cambiamos por una igual o equivalente. Si no hay, devolvemos el dinero.</li>
      </ul>
      <h2>5. Lo que no cubre la garantía</h2>
      <ul>
        <li>Desgaste normal, mal uso, accidentes o modificaciones del vehículo.</li>
        <li>Repuestos comprados para una referencia distinta a la del vehículo cuando no se validó la compatibilidad con nosotros.</li>
        <li>Mano de obra de instalación hecha por terceros.</li>
      </ul>
      <h2>6. Cómo pedir una garantía</h2>
      <ul>
        <li>Escríbenos por WhatsApp con tu número de pedido o factura, fotos del repuesto y una descripción de la falla.</li>
        <li>Lleva o envía la pieza a nuestro taller para la validación técnica. Respondemos en máximo 15 días hábiles, como indica la ley.</li>
      </ul>
      <p>Si compras en La Unión o el Norte del Valle, puedes agendar la instalación certificada en nuestro taller; las piezas instaladas por nosotros tienen respaldo directo.</p>
    </Legal>
  ),
});
