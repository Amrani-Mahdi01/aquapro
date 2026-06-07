"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import { useI18n } from "./i18n";
import { FallingDrops } from "./Decor";

const IMAGES = ["/hero/slide-1.jpg", "/hero/slide-2.jpg", "/hero/slide-3.jpg"];
const AUTOPLAY_MS = 6000;

export default function HeroSlider() {
  const { t, dir } = useI18n();
  const [index, setIndex] = useState(0);
  const count = IMAGES.length;
  const pausedRef = useRef(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((i: number) => setIndex((i + count) % count), [count]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Autoplay (respects reduced motion + hover pause)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      if (!pausedRef.current) setIndex((p) => (p + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [count]);

  return (
    <section aria-label="Mises en avant" className="bg-cream-50">
      {/* Slider — mechanics kept LTR so the track + arrows behave identically
          in both languages; only the text content flips direction. */}
      <div
        dir="ltr"
        className="relative h-[78vh] max-h-[760px] min-h-[480px] w-full overflow-hidden bg-navy-950"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
        onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (dx > 50) prev();
          else if (dx < -50) next();
          touchStartX.current = null;
        }}
      >
        {/* Track */}
        <div
          className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {IMAGES.map((image, i) => {
            const slide = t.slides[i];
            return (
              <div key={image} className="relative h-full w-full shrink-0">
                <Image
                  src={image}
                  alt={slide.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover"
                />
                {/* Flat legibility overlay (single solid tint, no gradient) */}
                <div className="absolute inset-0 bg-navy-950/60" />

                {/* Content */}
                <div className="absolute inset-0">
                  <div
                    dir={dir}
                    className="mx-auto flex h-full max-w-7xl items-center px-6 sm:px-10"
                  >
                    <div
                      className={`max-w-xl transition-all duration-700 ${
                        i === index
                          ? "translate-y-0 opacity-100"
                          : "translate-y-4 opacity-0"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 rounded-full bg-copper-500 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-white">
                        {slide.eyebrow}
                      </span>

                      <h1 className="font-display mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
                        {slide.title}
                        <br />
                        <span className="text-copper-300">
                          {slide.highlight}
                        </span>
                      </h1>

                      <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-navy-100">
                        {slide.subtitle}
                      </p>

                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                          href="#"
                          className="group inline-flex items-center gap-2 rounded-xl bg-copper-500 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-copper-600"
                        >
                          {slide.primary}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                        </a>
                        <a
                          href="#"
                          className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                        >
                          <Tag className="h-4 w-4" />
                          {slide.secondary}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Water drops falling over the hero */}
        <FallingDrops />

        {/* Arrows */}
        <button
          onClick={prev}
          aria-label={t.slider.prev}
          className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur transition-colors hover:bg-white/30 sm:left-6 sm:grid sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-6 w-6" strokeWidth={2} />
        </button>
        <button
          onClick={next}
          aria-label={t.slider.next}
          className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur transition-colors hover:bg-white/30 sm:right-6 sm:grid sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-6 w-6" strokeWidth={2} />
        </button>

        {/* Dots + counter */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
          <div className="flex items-center gap-2">
            {IMAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`${t.slider.goTo} ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-8 bg-copper-400"
                    : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
          <span className="ms-1 text-[0.78rem] font-semibold text-white/80">
            <span className="text-white">0{index + 1}</span> / 0{count}
          </span>
        </div>
      </div>
    </section>
  );
}
