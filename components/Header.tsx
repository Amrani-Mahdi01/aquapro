"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Headphones,
  Heart,
  LayoutGrid,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  Truck,
  X,
} from "lucide-react";
import Logo from "./Logo";
import { useI18n } from "./i18n";
import { CartDrawer, useCart } from "./cart";
import SearchOverlay from "./SearchOverlay";
import MegaMenu from "./MegaMenu";
import { CATEGORIES } from "./catalog";

export default function Header() {
  const { t, lang, dir, setLang } = useI18n();
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openCat, setOpenCat] = useState<string | null>(null);

  // Keep the last-opened panel mounted during the close fade.
  const lastCatRef = useRef<string | null>(null);
  if (openCat) lastCatRef.current = openCat;
  const displayCat = openCat ?? lastCatRef.current;

  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the mega-menu on an outside pointer-down (touch / hybrid devices).
  useEffect(() => {
    if (!openCat) return;
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenCat(null);
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [openCat]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const drawerClosed = dir === "rtl" ? "translate-x-full" : "-translate-x-full";

  return (
    <header className="relative z-50">
      {/* Utility bar */}
      <div className="hidden border-b border-navy-700/40 bg-navy-900 text-navy-100 lg:block">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-6 text-[0.78rem]">
          <p className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-copper-400" strokeWidth={1.8} />
            {t.utility.delivery}{" "}
            <span className="font-semibold text-white">
              {t.utility.deliveryHighlight}
            </span>
          </p>
          <nav className="flex items-center divide-x divide-navy-700/60 rtl:divide-x-reverse">
            <a className="px-4 transition-colors hover:text-copper-300" href="#">
              {t.utility.tracking}
            </a>
            <a
              className="flex items-center gap-1.5 px-4 transition-colors hover:text-copper-300"
              href="#"
            >
              <Headphones className="h-3.5 w-3.5" strokeWidth={1.8} />{" "}
              {t.utility.help}
            </a>
            <a
              className="flex items-center gap-1.5 px-4 transition-colors hover:text-copper-300"
              href="tel:+213000000000"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.8} />{" "}
              {t.utility.phone}
            </a>
            <div className="flex items-center gap-2 ps-4 font-semibold">
              <button
                onClick={() => setLang("fr")}
                className={
                  lang === "fr"
                    ? "text-white"
                    : "text-navy-300 transition-colors hover:text-copper-300"
                }
              >
                FR
              </button>
              <span className="text-navy-600">/</span>
              <button
                onClick={() => setLang("ar")}
                className={
                  lang === "ar"
                    ? "text-white"
                    : "text-navy-300 transition-colors hover:text-copper-300"
                }
              >
                AR
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Main bar + categories — sticky */}
      <div
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${
          scrolled ? "shadow-[0_10px_30px_-18px_rgba(9,20,40,0.45)]" : ""
        }`}
      >
        {/* Main bar */}
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-3.5">
          <Logo className="shrink-0" subline={t.brandSubline} />

          {/* Search */}
          <form
            className="group relative ms-2 hidden flex-1 items-center md:flex"
            role="search"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder={t.search.placeholder}
              className="h-12 min-w-0 flex-1 rounded-s-xl border border-e-0 border-cream-200 bg-white px-4 text-sm text-navy-800 outline-none placeholder:text-mute/70 focus:border-copper-300"
            />
            <button
              type="submit"
              className="flex h-12 items-center gap-2 rounded-e-xl bg-copper-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-copper-600"
            >
              <Search className="h-5 w-5" strokeWidth={2} />
              <span className="hidden lg:inline">{t.search.button}</span>
            </button>
          </form>

          {/* Actions */}
          <div className="ms-auto flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-lg text-navy-700 transition-colors hover:bg-cream-100 md:hidden"
              aria-label={t.search.button}
            >
              <Search className="h-5 w-5" strokeWidth={1.8} />
            </button>

            <a
              href="#"
              className="relative hidden h-10 w-10 place-items-center rounded-lg text-navy-700 transition-colors hover:bg-cream-100 md:grid"
              aria-label={t.actions.favoris}
            >
              <Heart className="h-5 w-5" strokeWidth={1.6} />
              <span className="absolute end-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-navy-800 text-[0.6rem] font-bold text-white">
                2
              </span>
            </a>

            <button
              onClick={openCart}
              className="relative grid h-10 w-10 place-items-center rounded-lg text-navy-700 transition-colors hover:bg-cream-100"
              aria-label={t.actions.cartLabel}
            >
              <ShoppingCart className="h-5 w-5" strokeWidth={1.6} />
              {count > 0 && (
                <span className="absolute end-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-navy-800 px-0.5 text-[0.6rem] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu toggle — sits on the end side:
              right in French (LTR), left in Arabic (RTL) */}
          <button
            onClick={() => setMenuOpen(true)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-navy-700 transition-colors hover:bg-cream-100 lg:hidden"
            aria-label={t.menu.open}
          >
            <Menu className="h-6 w-6" strokeWidth={1.8} />
          </button>
        </div>

        {/* Category nav (desktop only — mobile uses the drawer) */}
        <nav ref={navRef} className="hidden border-t border-cream-200 bg-white lg:block">
          <div
            className="relative mx-auto flex max-w-7xl items-center gap-1 px-4 sm:px-6"
            onMouseLeave={() => setOpenCat(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node))
                setOpenCat(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpenCat(null);
              else if (e.key === "ArrowDown" && openCat) {
                e.preventDefault();
                panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
              }
            }}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={openCat === "all"}
              aria-controls="megamenu-panel"
              className="flex items-center gap-2 rounded-t-md py-3 pe-5 text-sm font-bold text-navy-800"
              onMouseEnter={() => setOpenCat("all")}
              onFocus={() => setOpenCat("all")}
            >
              <LayoutGrid className="h-4 w-4 text-copper-500" strokeWidth={2} />
              {t.nav.all}
            </button>
            <ul className="hidden flex-1 items-center gap-1 overflow-x-auto lg:flex">
              {CATEGORIES.map((c) => (
                <li key={c.id} onMouseEnter={() => setOpenCat(c.id)}>
                  <a
                    href="#"
                    onFocus={() => setOpenCat(c.id)}
                    aria-haspopup="true"
                    aria-expanded={openCat === c.id}
                    aria-controls="megamenu-panel"
                    className="group relative block whitespace-nowrap px-3.5 py-3.5 text-[0.83rem] font-medium text-navy-600 transition-colors hover:text-navy-900"
                  >
                    {lang === "ar" ? c.nameAr : c.nameFr}
                    <span className="absolute inset-x-3 bottom-2 h-0.5 origin-left scale-x-0 rounded-full bg-copper-500 transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#"
              onMouseEnter={() => setOpenCat("promotions")}
              onFocus={() => setOpenCat("promotions")}
              aria-haspopup="true"
              aria-expanded={openCat === "promotions"}
              aria-controls="megamenu-panel"
              className="ms-auto hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-copper-50 px-3.5 py-1.5 text-[0.8rem] font-bold text-copper-700 ring-1 ring-copper-200 transition-colors hover:bg-copper-100 lg:flex"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-copper-500" />
              {t.nav.promotions}
            </a>

            {/* Hover mega-menu */}
            <div
              ref={panelRef}
              id="megamenu-panel"
              role="region"
              aria-label={t.nav.all}
              onClick={() => setOpenCat(null)}
              className={`absolute inset-x-0 top-full z-40 transition-all duration-200 ${
                openCat
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-1 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-b-2xl border border-t-0 border-cream-200 bg-white shadow-[0_24px_50px_-24px_rgba(9,20,40,0.5)]">
                <MegaMenu openCat={displayCat} />
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          menuOpen ? "" : "pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-navy-950/50 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute start-0 top-0 flex h-full w-[84%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : drawerClosed
          }`}
        >
          <div className="flex items-center justify-between border-b border-cream-200 px-5 py-4">
            <Logo subline={t.brandSubline} />
            <button
              onClick={() => setMenuOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-lg text-navy-700 hover:bg-cream-100"
              aria-label={t.menu.close}
            >
              <X className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>

          <div className="flex items-center gap-2 border-b border-cream-200 px-5 py-3">
            <div className="flex flex-1 items-center gap-2 rounded-lg border border-cream-200 bg-cream-50 px-3">
              <Search className="h-4 w-4 text-mute" strokeWidth={1.8} />
              <input
                placeholder={t.search.mobilePlaceholder}
                className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-mute/70"
              />
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-3">
            <p className="px-2 pb-2 text-[0.7rem] font-bold uppercase tracking-wider text-mute">
              {t.nav.sections}
            </p>
            <ul>
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <a
                    href="#"
                    className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-navy-700 hover:bg-cream-100"
                  >
                    {lang === "ar" ? c.nameAr : c.nameFr}
                    <ChevronDown className="h-4 w-4 -rotate-90 text-mute rtl:rotate-90" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#"
                  className="mt-1 flex items-center gap-2 rounded-lg bg-copper-50 px-3 py-3 text-sm font-bold text-copper-700"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-copper-500" />
                  {t.nav.promotions}
                </a>
              </li>
            </ul>
          </nav>

          {/* Language switch */}
          <div className="flex items-center gap-2 border-t border-cream-200 px-3 pt-3">
            <button
              onClick={() => setLang("fr")}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
                lang === "fr"
                  ? "bg-navy-800 text-white"
                  : "bg-cream-100 text-navy-700"
              }`}
            >
              Français
            </button>
            <button
              onClick={() => setLang("ar")}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-bold transition-colors ${
                lang === "ar"
                  ? "bg-navy-800 text-white"
                  : "bg-cream-100 text-navy-700"
              }`}
            >
              العربية
            </button>
          </div>

          <div className="space-y-1 px-3 py-3 text-sm">
            <a
              href="tel:+213000000000"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium text-navy-700 hover:bg-cream-100"
            >
              <Phone className="h-4 w-4" strokeWidth={1.7} /> {t.utility.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Overlays */}
      <CartDrawer />
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </header>
  );
}
