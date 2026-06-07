"use client";

import { useI18n } from "./i18n";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";
import { bestSellers } from "./catalog";
import { DropletAccent, GaugeAccent } from "./Decor";

export default function ProductGridSection() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden bg-navy-900 py-12 sm:py-16">
      <DropletAccent className="top-4 end-6 text-copper-400 opacity-[0.22]" />
      <GaugeAccent className="bottom-5 start-5 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          light
          title={t.sections.bestTitle}
          subtitle={t.sections.bestSubtitle}
          actionLabel={t.sections.viewAll}
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
