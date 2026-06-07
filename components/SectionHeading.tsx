import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  title,
  subtitle,
  actionLabel,
  actionHref = "#",
  light = false,
}: {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
  /** Light text for use on dark (navy) backgrounds. */
  light?: boolean;
}) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      <div>
        <h2
          className={`font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${
            light ? "text-white" : "text-navy-900"
          }`}
        >
          {title}
        </h2>
        {subtitle ? (
          <p className={`mt-1.5 text-sm ${light ? "text-navy-200" : "text-mute"}`}>
            {subtitle}
          </p>
        ) : null}
      </div>
      {actionLabel ? (
        <a
          href={actionHref}
          className={`group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-bold transition-colors ${
            light
              ? "text-copper-300 hover:text-copper-200"
              : "text-copper-600 hover:text-copper-700"
          }`}
        >
          {actionLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        </a>
      ) : null}
    </div>
  );
}
