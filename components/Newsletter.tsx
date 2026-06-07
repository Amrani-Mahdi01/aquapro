"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { useI18n } from "./i18n";
import { RisingBubbles, WaterWaves } from "./Decor";

export default function Newsletter() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");

  return (
    <section className="relative overflow-hidden bg-navy-900 py-12 sm:py-16">
      <WaterWaves />
      <RisingBubbles />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="text-start">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-copper-500 text-white">
              <Mail className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
              {t.sections.newsletterTitle}
            </h2>
            <p className="mt-2 max-w-md text-navy-100">
              {t.sections.newsletterSubtitle}
            </p>
            <p className="mt-2 text-xs text-navy-300">
              {t.sections.newsletterConsent}
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md items-center gap-2"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.sections.newsletterPlaceholder}
              aria-label={t.sections.newsletterPlaceholder}
              className="h-12 min-w-0 flex-1 rounded-xl border border-navy-700 bg-navy-800 px-4 text-sm text-white outline-none placeholder:text-navy-300 focus:border-copper-400"
            />
            <button
              type="submit"
              className="h-12 shrink-0 rounded-xl bg-copper-500 px-5 text-sm font-bold text-white transition-colors hover:bg-copper-600"
            >
              {t.sections.newsletterButton}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
