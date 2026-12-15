import { describe, it, expect } from "vitest";
import { orderMessage, infoMessage, customerSchema, waLink, compatMessage, waServices, diagnosisMessage, diagnosisSchema } from "./whatsapp";

const c = { name: "Jesús", phone: "3022525442", address: "CR 19 #15-44", payment: "NEQUI" };

describe("WhatsApp messages", () => {
  it("adds the certified installation request only when checked", () => {
    const items = [{ name: "Sensor MAF", qty: 1, price: 145000 }];
    const line = "\n\n⚠️ Quiero información sobre la instalación certificada en su taller. 🔧⚙️🏅\n\nGracias por elegir a";
    expect(orderMessage(items, c, "10:00", { installation: true })).toContain(line);
    expect(orderMessage(items, c, "10:00")).not.toContain(line);
  });
  it("compat question names the product", () => {
    expect(compatMessage("Sensor MAF")).toContain("*Sensor MAF*");
  });
  it("diagnosis button goes to the services number", () => {
    expect(waServices({ name: "Jesús", brand: "Chevrolet", model: "Spark GT", year: "2016" })).toMatch(/^https:\/\/api\.whatsapp\.com\/send\?phone=573022525442&text=.*diagn/);
  });
  it("diagnosis message matches the requested format", () => {
    expect(diagnosisMessage({ name: "Jesús", brand: "Chevrolet", model: "Spark GT", year: "2016" })).toBe(
      "Hola MJ Autopartes!!!👋\nSoy *Jesús*\nQuisiera agendar un diagnóstico🧾 para mi vehículo🚗.\nMarca: *Chevrolet*\nModelo: *Spark GT*\nAño: *2016*");
  });
  it("diagnosis rejects an invalid year", () => {
    expect(diagnosisSchema.safeParse({ name: "Jesús", brand: "Mazda", model: "3", year: "1800" }).success).toBe(false);
    expect(diagnosisSchema.safeParse({ name: "Jesús", brand: "Mazda", model: "3", year: "16" }).success).toBe(false);
  });
  it("order matches the MJ Autopartes format and totals", () => {
    const m = orderMessage(
      [
        { name: "Pastillas de Freno", detail: "Chevrolet Spark GT", qty: 1, price: 97200 },
        { name: "Líquido de frenos", detail: "DOT 4", qty: 1, price: 15000 },
        { name: "Aceite Castrol Magnatec", detail: "10W-40 1L", qty: 1, price: 81900 },
        { name: "Filtro de aceite", qty: 1, price: 25000 },
      ],
      c,
      "20:33",
    );
    expect(m).toBe([
      "Hola MJ Autopartes!!!👋", "Soy *Jesús*", "Estoy interesad@ en lo siguiente:", "",
      "📝*PEDIDO DETALLADO*", "===========================",
      "* 1x Pastillas de Freno", "  Chevrolet Spark GT ($97.200)",
      "* 1x Líquido de frenos", "  DOT 4 ($15.000)",
      "* 1x Aceite Castrol Magnatec", "  10W-40 1L ($81.900)",
      "* 1x Filtro de aceite ($25.000)", "   Subtotal: $219.100", "===========================", "*TOTAL: $219.100*", "",
      "🧾DATOS DEL CLIENTE:", "Nombre: Jesús", "Teléfono: 3022525442", "Dirección: CR 19 #15-44", "Hora: 20:33", "Forma de pago: NEQUI", "",
      "Gracias por elegir a", "*MJ Autopartes!!!*👋",
    ].join("\n"));
  });
  it("multiplies quantity by price", () => {
    expect(orderMessage([{ name: "Relé", qty: 3, price: 15000 }], c, "10:00")).toContain("*TOTAL: $45.000*");
  });
  it("info message", () => {
    expect(infoMessage("Jesús")).toBe("Hola MJ Autopartes!!!👋\nSoy *Jesús*\nQuisiera información🧾 sobre algunos repuestos⚙️ por favor...");
  });
  it("rejects script injection in customer data", () => {
    expect(customerSchema.safeParse({ ...c, name: "<script>" }).success).toBe(false);
    expect(customerSchema.safeParse({ ...c, address: "<img onerror=x>" }).success).toBe(false);
    expect(customerSchema.safeParse(c).success).toBe(true);
  });
  it("keeps emojis intact in the link", () => {
    expect(decodeURIComponent(waLink("Hola 👋 ⚠️ 🔧⚙️🏅").split("text=")[1] ?? "")).toBe("Hola 👋 ⚠️ 🔧⚙️🏅");
  });
  it("encodes the text in the link", () => {
    expect(waLink("a b&c")).toContain("text=a%20b%26c");
  });
});
