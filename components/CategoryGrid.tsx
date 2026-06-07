"use client";

import Image from "next/image";
import { useI18n } from "./i18n";
import SectionHeading from "./SectionHeading";
import { CATEGORIES } from "./catalog";

export default function CategoryGrid() {
  const { t, lang } = useI18n();

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          title={t.sections.categoriesTitle}
          subtitle={t.sections.categoriesSubtitle}
          actionLabel={t.nav.all}
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const name = lang === "ar" ? c.nameAr : c.nameFr;
            return (
              <a
                key={c.id}
                href="#"
                className="group flex items-center gap-3 rounded-2xl border border-cream-200 bg-white p-3 transition-all hover:border-copper-300 hover:shadow-[0_14px_30px_-20px_rgba(9,20,40,0.4)]"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-cream-50 ring-1 ring-cream-200">
                  <Image
                    src={c.image}
                    alt={name}
                    fill
                    sizes="56px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[0.95rem] font-bold text-navy-900">
                    {name}
                  </p>
                  <p className="text-xs text-mute">
                    <span dir="ltr">{c.count}+</span>
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
