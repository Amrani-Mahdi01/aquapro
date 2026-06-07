"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useI18n } from "./i18n";
import {
  PRODUCTS,
  formatPrice,
  productName,
  type Product,
} from "./catalog";

export type CartLine = { id: number; qty: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const priceOf = (id: number) => PRODUCTS.find((p) => p.id === id)?.price ?? 0;

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([
    { id: 1, qty: 1 },
    { id: 5, qty: 1 },
    { id: 8, qty: 1 },
  ]);
  const [open, setOpen] = useState(false);

  const addItem = (product: Product, qty = 1) => {
    setLines((ls) => {
      const found = ls.find((l) => l.id === product.id);
      if (found)
        return ls.map((l) =>
          l.id === product.id ? { ...l, qty: l.qty + qty } : l,
        );
      return [...ls, { id: product.id, qty }];
    });
    setOpen(true);
  };

  const setQty = (id: number, qty: number) =>
    setLines((ls) =>
      qty <= 0
        ? ls.filter((l) => l.id !== id)
        : ls.map((l) => (l.id === id ? { ...l, qty } : l)),
    );

  const remove = (id: number) => setLines((ls) => ls.filter((l) => l.id !== id));

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + priceOf(l.id) * l.qty, 0);

  return (
    <CartContext.Provider
      value={{
        lines,
        count,
        subtotal,
        open,
        openCart: () => setOpen(true),
        closeCart: () => setOpen(false),
        addItem,
        setQty,
        remove,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

/* ------------------------------------------------------------------ */
/* Mini-cart drawer                                                    */
/* ------------------------------------------------------------------ */

export function CartDrawer() {
  const { t, lang, dir } = useI18n();
  const c = t.cart;
  const { lines, count, subtotal, open, closeCart, setQty, remove } = useCart();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Panel lives on the END side (right in FR, left in AR).
  const closed = dir === "rtl" ? "-translate-x-full" : "translate-x-full";

  return (
    <div
      className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-navy-950/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        className={`absolute end-0 top-0 flex h-full w-[90%] max-w-md flex-col bg-cream-50 shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : closed
        }`}
        role="dialog"
        aria-label={c.title}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-cream-200 bg-white px-5 py-4">
          <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-navy-900">
            <ShoppingBag className="h-5 w-5 text-copper-500" strokeWidth={1.9} />
            {c.title}
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-navy-800 px-1 text-[0.66rem] font-bold text-white">
              {count}
            </span>
          </h2>
          <button
            onClick={closeCart}
            className="grid h-9 w-9 place-items-center rounded-lg text-navy-700 hover:bg-cream-100"
            aria-label={t.search.close}
          >
            <X className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>

        {/* Body */}
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-cream-100 text-navy-300">
              <ShoppingBag className="h-8 w-8" strokeWidth={1.5} />
            </span>
            <p className="font-display text-lg font-bold text-navy-900">
              {c.empty}
            </p>
            <p className="text-sm text-mute">{c.emptyNote}</p>
            <button
              onClick={closeCart}
              className="mt-2 rounded-xl bg-copper-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-copper-600"
            >
              {c.emptyCta}
            </button>
          </div>
        ) : (
          <ul className="flex-1 divide-y divide-cream-200 overflow-y-auto px-5">
            {lines.map((line) => {
              const product = PRODUCTS.find((p) => p.id === line.id);
              if (!product) return null;
              return (
                <li key={line.id} className="flex gap-3 py-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-cream-200">
                    <Image
                      src={product.image}
                      alt={productName(product, lang)}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold leading-tight text-navy-900">
                        {productName(product, lang)}
                      </p>
                      <button
                        onClick={() => remove(line.id)}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-mute transition-colors hover:bg-cream-100 hover:text-copper-600"
                        aria-label={c.remove}
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.7} />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[0.82rem] font-semibold text-copper-600">
                      {formatPrice(product.price, lang, c.currency)}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-lg border border-cream-200 bg-white">
                        <button
                          onClick={() => setQty(line.id, line.qty - 1)}
                          className="grid h-8 w-8 place-items-center text-navy-700 transition-colors hover:text-copper-600"
                          aria-label="-"
                        >
                          <Minus className="h-4 w-4" strokeWidth={2} />
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-navy-900">
                          {line.qty}
                        </span>
                        <button
                          onClick={() => setQty(line.id, line.qty + 1)}
                          className="grid h-8 w-8 place-items-center text-navy-700 transition-colors hover:text-copper-600"
                          aria-label="+"
                        >
                          <Plus className="h-4 w-4" strokeWidth={2} />
                        </button>
                      </div>
                      <span className="text-sm font-extrabold text-navy-900">
                        {formatPrice(product.price * line.qty, lang, c.currency)}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Footer */}
        {lines.length > 0 && (
          <div className="border-t border-cream-200 bg-white px-5 py-4">
            <div className="flex items-center justify-between text-sm text-mute">
              <span>{c.shipping}</span>
              <span>{c.shippingNote}</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span className="font-display text-base font-bold text-navy-900">
                {c.subtotal}
              </span>
              <span className="font-display text-xl font-extrabold text-navy-900">
                {formatPrice(subtotal, lang, c.currency)}
              </span>
            </div>
            <button className="mt-4 w-full rounded-xl bg-copper-500 py-3.5 text-sm font-bold text-white transition-colors hover:bg-copper-600">
              {c.checkout}
            </button>
            <button
              onClick={closeCart}
              className="mt-2 w-full rounded-xl border border-cream-200 bg-cream-50 py-3 text-sm font-bold text-navy-800 transition-colors hover:bg-cream-100"
            >
              {c.continue}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
