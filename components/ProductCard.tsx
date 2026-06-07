"use client";

import Image from "next/image";
import { Plus, Star } from "lucide-react";
import { useI18n } from "./i18n";
import { useCart } from "./cart";
import {
  discountPercent,
  formatPrice,
  productName,
  type Product,
} from "./catalog";

export default function ProductCard({
  product,
  imageSizes = "(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw",
}: {
  product: Product;
  imageSizes?: string;
}) {
  const { t, lang } = useI18n();
  const { addItem } = useCart();
  const off = discountPercent(product);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_-6px_rgba(9,20,40,0.18)] ring-1 ring-cream-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_46px_-22px_rgba(9,20,40,0.55)] hover:ring-cream-300">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-cream-50">
        <Image
          src={product.image}
          alt={productName(product, lang)}
          fill
          sizes={imageSizes}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge === "promo" && off != null ? (
          <span
            dir="ltr"
            className="absolute start-3 top-3 rounded-full bg-copper-500 px-2.5 py-1 text-[0.68rem] font-bold text-white"
          >
            -{off}%
          </span>
        ) : product.badge === "new" ? (
          <span className="absolute start-3 top-3 rounded-full bg-navy-800 px-2.5 py-1 text-[0.68rem] font-bold text-white">
            {t.product.new}
          </span>
        ) : null}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-3.5">
        <p className="text-[0.66rem] font-bold uppercase tracking-wider text-mute">
          {product.brand}
        </p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.5em] text-[0.9rem] font-bold leading-snug text-navy-900">
          {productName(product, lang)}
        </h3>

        <div
          dir="ltr"
          className="mt-1.5 flex items-center gap-1 text-[0.74rem] text-mute"
        >
          <Star className="h-3.5 w-3.5 fill-copper-400 text-copper-400" />
          <span className="font-semibold text-navy-700">
            {product.rating.toFixed(1)}
          </span>
          <span>({product.reviews})</span>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="font-display text-lg font-extrabold text-copper-600">
              {formatPrice(product.price, lang, t.cart.currency)}
            </span>
            {product.oldPrice ? (
              <span className="text-[0.78rem] text-mute line-through">
                {formatPrice(product.oldPrice, lang, t.cart.currency)}
              </span>
            ) : null}
          </div>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-navy-800 py-2.5 text-[0.82rem] font-bold text-white transition-colors hover:bg-copper-500"
          >
            <Plus className="h-4 w-4" strokeWidth={2.4} />
            {t.product.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
}
