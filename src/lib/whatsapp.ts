import { z } from "zod";
import { site } from "@/content/site";
import { formatCOP } from "@/content/data";

export type OrderItem = { name: string; detail?: string; qty: number; price: number };

export const customerSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre").max(80).regex(/^[\p{L}\p{M}\s.'-]+$/u, "Solo letras"),
  phone: z.string().trim().regex(/^\+?\d{7,15}$/, "Teléfono inválido"),
  address: z.string().trim().min(5, "Escribe tu dirección").max(160).regex(/^[^<>{}]*$/, "Caracteres no permitidos"),
  payment: z.string().trim().min(2).max(40),
});
export type Customer = z.infer<typeof customerSchema>;

const clean = (s: string) => s.replace(/[*_~`]/g, "").trim();

export const infoSchema = z.object({ name: customerSchema.shape.name });

export function infoMessage(name: string) {
  return [`Hola ${site.name}!!!👋`, `Soy *${clean(name)}*`, "Quisiera información🧾 sobre algunos repuestos⚙️ por favor..."].join("\n");
}

export function orderMessage(items: OrderItem[], c: Customer, time: string, opts: { installation?: boolean } = {}) {
  const sep = "===========================";
  const lines = items.map((i) => {
    const total = formatCOP(i.qty * i.price);
    return i.detail
      ? `* ${i.qty}x ${clean(i.name)}\n  ${clean(i.detail)} (${total})`
      : `* ${i.qty}x ${clean(i.name)} (${total})`;
  });
  const subtotal = formatCOP(items.reduce((s, i) => s + i.qty * i.price, 0));
  return [
    `Hola ${site.name}!!!👋`, `Soy *${clean(c.name)}*`, "Estoy interesad@ en lo siguiente:", "",
    "📝*PEDIDO DETALLADO*", sep, ...lines, `   Subtotal: ${subtotal}`, sep, `*TOTAL: ${subtotal}*`, "",
    "🧾DATOS DEL CLIENTE:", `Nombre: ${clean(c.name)}`, `Teléfono: ${clean(c.phone)}`, `Dirección: ${clean(c.address)}`,
    `Hora: ${time}`, `Forma de pago: ${clean(c.payment)}`, "",
    ...(opts.installation ? ["⚠️ Quiero información sobre la instalación certificada en su taller. 🔧⚙️🏅", ""] : []),
    "Gracias por elegir a", `*${site.name}!!!*👋`,
  ].join("\n");
}

const maxYear = new Date().getFullYear() + 1;
const vehicleText = (msg: string) => z.string().trim().min(1, msg).max(40).regex(/^[^<>{}*_~`]*$/, "Caracteres no permitidos");
export const diagnosisSchema = z.object({
  name: customerSchema.shape.name,
  brand: vehicleText("Escribe la marca"),
  model: vehicleText("Escribe el modelo"),
  year: z.string().trim().regex(/^\d{4}$/, "Año de 4 dígitos")
    .refine((y) => +y >= 1950 && +y <= maxYear, `Año entre 1950 y ${maxYear}`),
});
export type Diagnosis = z.infer<typeof diagnosisSchema>;

export function diagnosisMessage(d: Diagnosis) {
  return [
    `Hola ${site.name}!!!👋`, `Soy *${clean(d.name)}*`, "Quisiera agendar un diagnóstico🧾 para mi vehículo🚗.",
    `Marca: *${clean(d.brand)}*`, `Modelo: *${clean(d.model)}*`, `Año: *${clean(d.year)}*`,
  ].join("\n");
}

export function compatMessage(product: string) {
  return `Hola ${site.name}! \n\n¿El repuesto *${clean(product)}* sirve para mi vehículo?\n\nMarca / modelo / año: `;
}

export function waLink(text: string, number: string = site.whatsapp) {
  // api.whatsapp.com conserva los emojis; el redireccionamiento de wa.me los daña en algunos Android.
  return `https://api.whatsapp.com/send?phone=${number}&text=${encodeURIComponent(text)}`;
}

export const waServices = (d: Diagnosis, number: string = site.whatsappServices) => waLink(diagnosisMessage(d), number);
