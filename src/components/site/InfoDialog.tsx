import { useState, type ReactNode } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { infoMessage, infoSchema, waLink } from "@/lib/whatsapp";

export function InfoDialog({ children, number }: { children: ReactNode; number?: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = infoSchema.safeParse({ name });
    if (!r.success) { setError(r.error.issues[0]?.message ?? "Nombre inválido"); return; }
    setError("");
    window.open(waLink(infoMessage(r.data.name), number), "_blank", "noopener,noreferrer");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Escríbenos por WhatsApp</DialogTitle>
          <DialogDescription>Dinos tu nombre y te asesoramos con tus repuestos.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} noValidate className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="info-name">Nombre</Label>
            <Input id="info-name" placeholder="Tu nombre" maxLength={80} value={name} aria-invalid={!!error} onChange={(e) => setName(e.target.value)} />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
          <Button type="submit" variant="whatsapp" size="lg">Enviar por WhatsApp</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
