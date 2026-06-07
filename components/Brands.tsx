"use client";

import { useI18n } from "./i18n";
import SectionHeading from "./SectionHeading";
import { BRANDS } from "./catalog";
import { BubblesAccent } from "./Decor";
import BrandLogo from "./BrandLogo";

export default function Brands() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16">
      <BubblesAccent className="bottom-0 end-6 text-navy-400" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          title={t.sections.brandsTitle}
          subtitle={t.sections.brandsSubtitle}
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <a
              key={brand.slug}
              href="#"
              aria-label={brand.name}
              className="group grid h-20 place-items-center rounded-xl border border-cream-200 bg-cream-50 px-4 text-center transition-colors hover:border-copper-300"
            >
              <BrandLogo brand={brand} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
