"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "./i18n";
import { promoProducts } from "./catalog";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";
import { ValveAccent } from "./Decor";

export default function ProductRail() {
  const { t, dir } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (next: boolean) => {
    trackRef.current?.scrollBy({
      left: (next ? 1 : -1) * (dir === "rtl" ? -1 : 1) * 480,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-cream-50 py-12 sm:py-16">
      <ValveAccent className="bottom-3 end-3 opacity-[0.16]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div className="flex-1">
            <SectionHeading
              title={t.sections.promosTitle}
              subtitle={t.sections.promosSubtitle}
            />
          </div>

          <div className="mb-7 hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollBy(false)}
              aria-label={t.slider.prev}
              className="grid h-10 w-10 place-items-center rounded-full border border-cream-200 bg-white text-navy-700 transition-colors hover:border-copper-300 hover:text-copper-600"
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(true)}
              aria-label={t.slider.next}
              className="grid h-10 w-10 place-items-center rounded-full border border-cream-200 bg-white text-navy-700 transition-colors hover:border-copper-300 hover:text-copper-600"
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {promoProducts.map((p) => (
            <div
              key={p.id}
              className="w-[220px] shrink-0 snap-start sm:w-[240px]"
            >
              <ProductCard
                product={p}
                imageSizes="(max-width:640px) 220px, 240px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
