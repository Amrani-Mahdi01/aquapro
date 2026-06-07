"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useI18n } from "./i18n";
import {
  CATEGORIES,
  PRODUCTS,
  promoProducts,
  formatPrice,
  productName,
} from "./catalog";

export default function MegaMenu({ openCat }: { openCat: string | null }) {
  const { t, lang } = useI18n();
  if (!openCat) return null;

  /* All departments → category grid */
  if (openCat === "all") {
    return (
      <div className="grid grid-cols-4 gap-1.5 p-4">
        {CATEGORIES.map((c) => (
          <a
            key={c.id}
            href="#"
            className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-cream-50"
          >
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg ring-1 ring-cream-200">
              <Image
                src={c.image}
                alt=""
                fill
                sizes="48px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-navy-900">
                {lang === "ar" ? c.nameAr : c.nameFr}
              </p>
              <p className="text-xs text-mute">
                <span dir="ltr">{c.count}+</span>
              </p>
            </div>
          </a>
        ))}
      </div>
    );
  }

  /* Promotions or a single category → feature banner + product grid */
  const isPromo = openCat === "promotions";
  const cat = CATEGORIES.find((c) => c.id === openCat);
  const ownProducts = isPromo
    ? promoProducts
    : PRODUCTS.filter((p) => p.categoryId === openCat);
  const hasOwn = ownProducts.length > 0;
  const list = (hasOwn ? ownProducts : promoProducts).slice(0, 6);

  const title = isPromo ? t.nav.promotions : cat ? (lang === "ar" ? cat.nameAr : cat.nameFr) : "";
  const image = isPromo
    ? "/products/faucet-gold.jpg"
    : cat?.image ?? "/products/faucet-chrome.jpg";
  const listLabel = hasOwn ? title : t.sections.bestTitle;

  return (
    <div className="grid grid-cols-[240px_1fr] gap-5 p-5">
      {/* Feature banner */}
      <a
        href="#"
        className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden rounded-xl"
      >
        <Image
          src={image}
          alt=""
          fill
          sizes="240px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-navy-950/45" />
        <div className="relative p-4">
          <p className="font-display text-lg font-extrabold leading-tight text-white">
            {title}
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-copper-300">
            {t.sections.viewAll}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </span>
        </div>
      </a>

      {/* Products */}
      <div>
        <p className="mb-2 px-2 text-[0.72rem] font-bold uppercase tracking-wide text-mute">
          {listLabel}
        </p>
        <div className="grid grid-cols-3 gap-1">
          {list.map((p) => (
            <a
              key={p.id}
              href="#"
              className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-cream-50"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-cream-200">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[0.82rem] font-bold text-navy-900">
                  {productName(p, lang)}
                </p>
                <p className="text-[0.8rem] font-bold text-copper-600">
                  {formatPrice(p.price, lang, t.cart.currency)}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
