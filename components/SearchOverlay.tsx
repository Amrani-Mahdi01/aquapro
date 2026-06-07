"use client";

import { useEffect, useRef, useState } from "react";
import { Search, TrendingUp, X } from "lucide-react";
import { useI18n } from "./i18n";

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      // focus after the open transition starts
      const id = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => {
        window.clearTimeout(id);
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-navy-950/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`absolute inset-x-0 top-0 bg-white shadow-xl transition-transform duration-300 ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
        role="dialog"
        aria-label={t.search.title}
      >
        <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center gap-2"
          >
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-cream-200 bg-cream-50 px-3 focus-within:border-copper-300">
              <Search className="h-5 w-5 shrink-0 text-mute" strokeWidth={1.9} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search.placeholder}
                className="h-12 w-full bg-transparent text-sm text-navy-800 outline-none placeholder:text-mute/70"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-mute hover:bg-cream-100"
                  aria-label={t.search.close}
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="hidden h-12 items-center rounded-xl bg-copper-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-copper-600 sm:flex"
            >
              {t.search.button}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-navy-700 hover:bg-cream-100"
              aria-label={t.search.close}
            >
              <X className="h-6 w-6" strokeWidth={1.8} />
            </button>
          </form>

          <div className="pb-2 pt-4">
            <p className="mb-2 flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-wide text-mute">
              <TrendingUp className="h-3.5 w-3.5 text-copper-500" />
              {t.search.popular}
            </p>
            <div className="flex flex-wrap gap-2">
              {t.search.popularItems.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setQuery(item);
                    inputRef.current?.focus();
                  }}
                  className="rounded-full bg-cream-100 px-3.5 py-1.5 text-[0.82rem] font-medium text-navy-700 transition-colors hover:bg-copper-50 hover:text-copper-700"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
