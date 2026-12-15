import { createContext, useContext, useEffect, useMemo, useState, type ReactNode, type Context } from "react";
import { products } from "@/content/data";

type Line = { slug: string; qty: number };
type Cart = {
  lines: Line[]; count: number; total: number; open: boolean;
  setOpen: (o: boolean) => void; add: (slug: string) => void; setQty: (slug: string, qty: number) => void; clear: () => void;
};
// Una sola instancia del contexto aunque Vite recargue este módulo (HMR).
const g = globalThis as unknown as { __mjCartCtx?: Context<Cart | null> };
const Ctx = (g.__mjCartCtx ??= createContext<Cart | null>(null));
const KEY = "mj-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(raw)) setLines(raw.filter((l) => products.some((p) => p.slug === l?.slug) && Number.isInteger(l.qty) && l.qty > 0 && l.qty < 100));
    } catch { /* ignorar datos corruptos */ }
  }, []);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(lines)); }, [lines]);
  const value = useMemo<Cart>(() => {
    const total = lines.reduce((s, l) => s + (products.find((p) => p.slug === l.slug)?.price ?? 0) * l.qty, 0);
    return {
      lines, open, setOpen, total, count: lines.reduce((s, l) => s + l.qty, 0),
      add: (slug) => { setLines((ls) => ls.some((l) => l.slug === slug) ? ls.map((l) => l.slug === slug ? { ...l, qty: Math.min(99, l.qty + 1) } : l) : [...ls, { slug, qty: 1 }]); setOpen(true); },
      setQty: (slug, qty) => setLines((ls) => qty <= 0 ? ls.filter((l) => l.slug !== slug) : ls.map((l) => l.slug === slug ? { ...l, qty: Math.min(99, qty) } : l)),
      clear: () => setLines([]),
    };
  }, [lines, open]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart fuera de CartProvider");
  return c;
}
