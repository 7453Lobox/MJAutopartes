import { useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { diagnosisSchema, waServices, type Diagnosis } from "@/lib/whatsapp";

const fields: { key: keyof Diagnosis; label: string; placeholder: string; inputMode?: "numeric" }[] = [
  { key: "name", label: "Nombre", placeholder: "Tu nombre" },
  { key: "brand", label: "Marca", placeholder: "Ej: Chevrolet" },
  { key: "model", label: "Modelo", placeholder: "Ej: Spark GT" },
  { key: "year", label: "Año", placeholder: "Ej: 2016", inputMode: "numeric" },
];

export function DiagnosisDialog({ children, number }: { children: ReactNode; number?: string }) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Diagnosis>({ name: "", brand: "", model: "", year: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Diagnosis, string>>>({});

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = diagnosisSchema.safeParse(data);
    if (!r.success) {
      const errs: typeof errors = {};
      for (const i of r.error.issues) errs[i.path[0] as keyof Diagnosis] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    window.open(waServices(r.data, number), "_blank", "noopener,noreferrer");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Agendar diagnóstico</DialogTitle>
          <DialogDescription>Cuéntanos de tu vehículo y te atendemos por WhatsApp.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} noValidate className="grid gap-4">
          {fields.map((f) => (
            <div key={f.key} className="grid gap-2">
              <Label htmlFor={`diag-${f.key}`}>{f.label}</Label>
              <Input id={`diag-${f.key}`} placeholder={f.placeholder} inputMode={f.inputMode} maxLength={f.key === "year" ? 4 : 80}
                value={data[f.key]} aria-invalid={!!errors[f.key]}
                onChange={(e) => setData({ ...data, [f.key]: e.target.value })} />
              {errors[f.key] && <p className="text-sm text-destructive">{errors[f.key]}</p>}
            </div>
          ))}
          <Button type="submit" variant="whatsapp" size="lg">Enviar por WhatsApp</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
