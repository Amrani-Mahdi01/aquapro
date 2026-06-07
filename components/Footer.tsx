"use client";

import {
  Truck,
  Wallet,
  ShieldCheck,
  Headset,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  AtSign,
} from "lucide-react";
import { useI18n } from "./i18n";
import { CATEGORIES } from "./catalog";
import Logo from "./Logo";
import { BubblesAccent } from "./Decor";

const BENEFIT_ICONS = [Truck, Wallet, ShieldCheck, Headset];
const SOCIAL_ICONS = [MessageCircle, Send, AtSign];

export default function Footer() {
  const { t, lang } = useI18n();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-200">
      <BubblesAccent className="top-2 end-10 text-white opacity-30" />
      {/* PART A — benefits strip */}
      <div className="relative border-b border-navy-800">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4">
          {t.footer.benefits.map((benefit, i) => {
            const Icon = BENEFIT_ICONS[i] ?? Truck;
            return (
              <div key={benefit} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy-900 text-copper-400 ring-1 ring-navy-800">
                  <Icon className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <span className="text-sm font-semibold text-white">
                  {benefit}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* PART B — main */}
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* Col 1 — brand */}
        <div>
          <Logo variant="light" subline={t.brandSubline} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-300">
            {t.footer.about}
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            {SOCIAL_ICONS.map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label={t.footer.social[i]}
                className="grid h-9 w-9 place-items-center rounded-lg bg-navy-900 text-navy-300 ring-1 ring-navy-800 transition-colors hover:text-copper-300"
              >
                <Icon className="h-4 w-4" strokeWidth={1.7} />
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 — shop */}
        <div>
          <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-white">
            {t.footer.shopTitle}
          </h3>
          {CATEGORIES.slice(0, 6).map((c) => (
            <a
              key={c.id}
              href="#"
              className="block py-1 text-sm text-navy-300 transition-colors hover:text-copper-300"
            >
              {lang === "ar" ? c.nameAr : c.nameFr}
            </a>
          ))}
          <a
            href="#"
            className="block py-1 text-sm text-navy-300 transition-colors hover:text-copper-300"
          >
            {t.footer.promotions}
          </a>
        </div>

        {/* Col 3 — help */}
        <div>
          <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-white">
            {t.footer.helpTitle}
          </h3>
          {t.footer.helpLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="block py-1 text-sm text-navy-300 transition-colors hover:text-copper-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Col 4 — contact */}
        <div>
          <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wide text-white">
            {t.footer.contactTitle}
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm text-navy-300">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-copper-400"
                strokeWidth={1.7}
              />
              <span>{t.footer.address}</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-navy-300">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-copper-400"
                strokeWidth={1.7}
              />
              <span>{t.utility.phone}</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-navy-300">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-copper-400"
                strokeWidth={1.7}
              />
              <span>{t.footer.email}</span>
            </li>
            <li className="flex items-start gap-3 text-sm text-navy-300">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-copper-400"
                strokeWidth={1.7}
              />
              <span>{t.footer.hours}</span>
            </li>
          </ul>
          <span className="mt-4 inline-block rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-copper-300 ring-1 ring-navy-800">
            {t.footer.paymentTitle}
          </span>
        </div>
      </div>

      {/* PART C — bottom bar */}
      <div className="border-t border-navy-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-navy-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            <span dir="ltr">© 2026 AquaPro</span>
            {" · "}
            {t.footer.rights}
          </p>
          <p>{t.footer.madeIn}</p>
        </div>
      </div>
    </footer>
  );
}
