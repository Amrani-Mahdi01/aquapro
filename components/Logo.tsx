type LogoProps = {
  className?: string;
  /** Use the light wordmark on dark backgrounds */
  variant?: "dark" | "light";
  /** Tagline under the wordmark (translatable) */
  subline?: string;
};

export default function Logo({
  className = "",
  variant = "dark",
  subline = "Plomberie · Sanitaire",
}: LogoProps) {
  const wordmark = variant === "light" ? "text-white" : "text-navy-800";
  const sublineColor = variant === "light" ? "text-navy-200" : "text-mute";

  return (
    <a
      href="#"
      aria-label="AquaPro — accueil"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      {/* Mark */}
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy-800 shadow-[0_6px_16px_-6px_rgba(9,20,40,0.6)] ring-1 ring-white/10 transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-11 sm:w-11">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* Water droplet */}
          <path
            d="M12 2.5c3.6 4.2 6.2 7.6 6.2 11A6.2 6.2 0 0 1 12 19.7 6.2 6.2 0 0 1 5.8 13.5c0-3.4 2.6-6.8 6.2-11Z"
            fill="#c2703d"
          />
          {/* Inner highlight */}
          <path
            d="M9.4 13.4c0 1.9 1.2 3.3 2.9 3.6"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.2rem] font-extrabold tracking-tight sm:text-[1.35rem] ${wordmark}`}
        >
          Aqua<span className="text-copper-500">Pro</span>
        </span>
        <span
          className={`mt-1 hidden text-[0.62rem] font-semibold uppercase tracking-[0.2em] min-[420px]:block ${sublineColor}`}
        >
          {subline}
        </span>
      </span>
    </a>
  );
}
