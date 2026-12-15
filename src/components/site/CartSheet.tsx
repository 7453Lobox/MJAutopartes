import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCOP, products } from "@/content/data";
import { paymentMethods } from "@/content/site";
import { useCart } from "@/lib/cart";
import { customerSchema, orderMessage, waLink } from "@/lib/whatsapp";

export function CartSheet() {
  const { lines, open, setOpen, setQty, total, clear } = useCart();
  const [form, setForm] = useState({ name: "", phone: "", address: "", payment: "NEQUI" });
  const [install, setInstall] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const items = lines.flatMap((l) => {
    const p = products.find((x) => x.slug === l.slug);
    return p ? [{ ...p, qty: l.qty }] : [];
  });

  function send() {
    const r = customerSchema.safeParse(form);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    const time = new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit", hour12: false });
    const msg = orderMessage(items.map((i) => ({ name: i.name, qty: i.qty, price: i.price })), r.data, time, { installation: install });
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    clear();
    setOpen(false);
  }

  const field = (k: keyof typeof form, label: string, type = "text", auto = "") => (
    <div className="space-y-1">
      <Label htmlFor={`c-${k}`}>{label}</Label>
      <Input id={`c-${k}`} type={type} autoComplete={auto} maxLength={160} value={form[k]}
        onChange={(e) => setForm({ ...form, [k]: e.target.value })} aria-invalid={!!errors[k]} />
      {errors[k] && <p className="text-xs text-destructive">{errors[k]}</p>}
    </div>
  );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="text-display text-2xl text-primary">Tu pedido</SheetTitle>
          <SheetDescription>Revisa tu pedido y envíalo por WhatsApp.</SheetDescription>
        </SheetHeader>
        {items.length === 0 ? (
          <p className="px-4 py-10 text-center text-muted-foreground">Aún no has agregado repuestos.</p>
        ) : (
          <div className="space-y-6 px-4 pb-6">
            <ul className="divide-y divide-border">
              {items.map((i) => (
                <li key={i.slug} className="flex items-center gap-3 py-3">
                  <div className="flex-1">
                    <p className="font-semibold">{i.name}</p>
                    <p className="text-sm text-muted-foreground">{formatCOP(i.price)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button size="icon" variant="outline" aria-label="Quitar uno" onClick={() => setQty(i.slug, i.qty - 1)}>{i.qty === 1 ? <Trash2 /> : <Minus />}</Button>
                    <span className="w-6 text-center font-semibold">{i.qty}</span>
                    <Button size="icon" variant="outline" aria-label="Agregar uno" onClick={() => setQty(i.slug, i.qty + 1)}><Plus /></Button>
                  </div>
                </li>
              ))}
            </ul>
            <p className="flex justify-between text-lg font-bold"><span>Total</span><span className="text-accent">{formatCOP(total)}</span></p>
            <div className="space-y-3">
              {field("name", "Nombre", "text", "name")}
              {field("phone", "Teléfono", "tel", "tel")}
              {field("address", "Dirección", "text", "street-address")}
              <div className="space-y-1">
                <Label htmlFor="c-payment">Forma de pago</Label>
                <select id="c-payment" value={form.payment} onChange={(e) => setForm({ ...form, payment: e.target.value })}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                  {paymentMethods.map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
            </div>
            <div className="rounded-md border border-accent/40 bg-accent/10 p-3 text-sm">
              <p>¿Estás en La Unión o el Norte del Valle? Puedes comprar tu repuesto online y agendar la instalación certificada en nuestro taller.</p>
              <label className="mt-2 flex cursor-pointer items-center gap-2 font-semibold">
                <input type="checkbox" checked={install} onChange={(e) => setInstall(e.target.checked)} className="size-4 accent-[var(--accent)]" />
                Quiero información sobre la instalación certificada
              </label>
            </div>
            <Button variant="whatsapp" size="xl" className="w-full" onClick={send}>Enviar pedido por WhatsApp</Button>
            <p className="text-xs text-muted-foreground">Al enviar aceptas nuestra <a href="/privacidad" className="underline">política de privacidad</a>. Tus datos solo se envían a WhatsApp, no se guardan en este sitio.</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
