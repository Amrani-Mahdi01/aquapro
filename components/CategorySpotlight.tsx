"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useI18n } from "./i18n";
import { DropletAccent } from "./Decor";

export default function CategorySpotlight() {
  const { t } = useI18n();

  const banners = [
    {
      image: "/products/bathroom-dark.jpg",
      kicker: t.sections.spotlightSanitaireKicker,
      title: t.sections.spotlightSanitaireTitle,
      cta: t.sections.spotlightSanitaireCta,
    },
    {
      image: "/products/tools.jpg",
      kicker: t.sections.spotlightOutilsKicker,
      title: t.sections.spotlightOutilsTitle,
      cta: t.sections.spotlightOutilsCta,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16">
      <DropletAccent className="bottom-4 start-4 text-navy-600 opacity-[0.16]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {banners.map((banner) => (
            <a
              key={banner.title}
              href="#"
              className="group relative block min-h-[260px] overflow-hidden rounded-2xl sm:min-h-[320px]"
            >
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navy-950/55" />
              <div className="absolute inset-0 flex flex-col items-start justify-end p-6 sm:p-8">
                <span className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-copper-300">
                  {banner.kicker}
                </span>
                <h3 className="mt-2 max-w-xs font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  {banner.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-navy-900 transition-colors group-hover:bg-copper-500 group-hover:text-white">
                  {banner.cta}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
