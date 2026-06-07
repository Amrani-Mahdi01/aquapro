"use client";

import { useState } from "react";
import type { Brand } from "./catalog";

/**
 * Shows a brand's official logo when a file exists at
 * `public/brands/<slug>.svg` (or `.png` / `.webp`), with a clean
 * grayscale → full-color-on-hover treatment. Falls back to a styled
 * wordmark of the name when no logo file is found. Just drop the file in —
 * no code change needed.
 */
export default function BrandLogo({ brand }: { brand: Brand }) {
  const candidates = brand.logo
    ? [brand.logo]
    : [
        `/brands/${brand.slug}.svg`,
        `/brands/${brand.slug}.png`,
        `/brands/${brand.slug}.webp`,
      ];

  const [i, setI] = useState(0);

  // Exhausted all candidates → show the styled name.
  if (i >= candidates.length) {
    return (
      <span className="font-display text-lg font-extrabold tracking-tight text-navy-700 transition-colors group-hover:text-copper-600">
        {brand.name}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={candidates[i]}
      alt={brand.name}
      loading="lazy"
      onError={() => setI((n) => n + 1)}
      className="max-h-9 w-auto max-w-[80%] object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
    />
  );
}
