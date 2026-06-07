/* Decorative, plumbing-themed SVG/CSS animations. Purely visual (aria-hidden). */

/** A drifting water-surface wave line (two layers at different speeds). */
export function WaterWaves({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 top-0 overflow-hidden ${className}`}
    >
      <svg
        className="animate-wave h-8 w-[200%] text-copper-500/40 sm:h-10"
        viewBox="0 0 2880 40"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 22 Q 360 4 720 22 T 1440 22 T 2160 22 T 2880 22"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <svg
        className="animate-wave absolute inset-x-0 top-2 h-8 w-[200%] text-white/15 sm:h-10"
        style={{ animationDuration: "20s" }}
        viewBox="0 0 2880 40"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 18 Q 360 34 720 18 T 1440 18 T 2160 18 T 2880 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/** Air bubbles rising — for dark/navy water sections. */
const BUBBLES = [
  { left: "8%", size: 10, delay: "0s", dur: "8s" },
  { left: "20%", size: 6, delay: "1.6s", dur: "6.5s" },
  { left: "34%", size: 14, delay: "3.1s", dur: "9s" },
  { left: "52%", size: 8, delay: "0.8s", dur: "7.2s" },
  { left: "67%", size: 5, delay: "2.4s", dur: "6s" },
  { left: "79%", size: 12, delay: "4s", dur: "8.5s" },
  { left: "92%", size: 7, delay: "1.2s", dur: "7s" },
];

export function RisingBubbles({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {BUBBLES.map((b, i) => (
        <span
          key={i}
          className="animate-bubble absolute bottom-2 rounded-full bg-white/10 ring-1 ring-white/15"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            animationDelay: b.delay,
            animationDuration: b.dur,
          }}
        />
      ))}
    </div>
  );
}

/** A faint horizontal pipe with flowing water — section background accent. */
export function FlowingPipeBg({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        className="absolute left-0 top-1/2 w-full -translate-y-1/2"
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        fill="none"
      >
        <line
          x1="0"
          y1="20"
          x2="1200"
          y2="20"
          stroke="#142547"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <line
          x1="0"
          y1="20"
          x2="1200"
          y2="20"
          stroke="#7cc4f0"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="18 42"
          className="animate-flow"
        />
      </svg>
    </div>
  );
}

/** A standalone pipe divider: chrome pipe + flowing water + a drip from the valve. */
export function PipeDivider() {
  return (
    <div aria-hidden className="relative overflow-hidden bg-cream-50">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        <div className="relative w-full">
          <svg
            viewBox="0 0 1200 48"
            className="h-11 w-full sm:h-14"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* pipe body */}
            <line
              x1="44"
              y1="24"
              x2="1156"
              y2="24"
              stroke="#142547"
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* top highlight */}
            <line
              x1="52"
              y1="19"
              x2="1148"
              y2="19"
              stroke="#2c4677"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* flowing water */}
            <line
              x1="44"
              y1="24"
              x2="1156"
              y2="24"
              stroke="#7cc4f0"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="20 40"
              className="animate-flow"
              opacity="0.85"
            />
            {/* connectors / end flanges */}
            <rect x="26" y="11" width="22" height="26" rx="4" fill="#142547" />
            <rect x="1152" y="11" width="22" height="26" rx="4" fill="#142547" />
            {/* center valve */}
            <rect x="595" y="2" width="10" height="14" rx="2" fill="#c2703d" />
            <circle cx="600" cy="24" r="15" fill="#c2703d" />
            <circle cx="600" cy="24" r="7" fill="#a85b30" />
          </svg>
          {/* drip falling from the valve (centered under it) */}
          <span className="animate-drip absolute left-1/2 top-1/2 h-2.5 w-1.5 -translate-x-1/2 rounded-full bg-sky-300/80" />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Small corner accents (subtle, decorative). Position + opacity via */
/* the wrapper className when placing.                               */
/* ---------------------------------------------------------------- */

/** A small plumbing shut-off valve whose handwheel turns slowly. */
export function ValveAccent({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <svg viewBox="0 0 80 100" className="h-24 w-20 sm:h-28 sm:w-24" fill="none">
        {/* vertical pipe */}
        <line x1="40" y1="58" x2="40" y2="100" stroke="#142547" strokeWidth="12" strokeLinecap="round" />
        {/* water flowing down the pipe */}
        <line x1="40" y1="58" x2="40" y2="100" stroke="#7cc4f0" strokeWidth="5" strokeLinecap="round" strokeDasharray="13 21" className="animate-flow" />
        {/* valve body */}
        <rect x="26" y="50" width="28" height="12" rx="3" fill="#142547" />
        {/* spinning handwheel (6 spokes) */}
        <g className="animate-spin-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <circle cx="40" cy="32" r="18" stroke="#c2703d" strokeWidth="4" />
          <line x1="40" y1="14" x2="40" y2="50" stroke="#c2703d" strokeWidth="4" strokeLinecap="round" />
          <line x1="22" y1="32" x2="58" y2="32" stroke="#c2703d" strokeWidth="4" strokeLinecap="round" />
          <line x1="27.3" y1="19.3" x2="52.7" y2="44.7" stroke="#c2703d" strokeWidth="3" strokeLinecap="round" />
          <line x1="52.7" y1="19.3" x2="27.3" y2="44.7" stroke="#c2703d" strokeWidth="3" strokeLinecap="round" />
          <circle cx="40" cy="32" r="5" fill="#a85b30" />
        </g>
      </svg>
    </div>
  );
}

/** Two water droplets gently bobbing. Color via `text-*`. */
export function DropletAccent({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <div className="relative h-24 w-16 sm:h-28 sm:w-20">
        <svg viewBox="0 0 80 112" className="h-full w-full" fill="currentColor">
          <g
            className="animate-float"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <path d="M40 8 C 54 30, 62 40, 62 54 A 22 22 0 1 1 18 54 C 18 40, 26 30, 40 8 Z" />
          </g>
          <g
            className="animate-float"
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animationDelay: "1.3s",
            }}
          >
            <path
              d="M66 60 C 71 67, 74 71, 74 76 A 8 8 0 1 1 58 76 C 58 71, 61 67, 66 60 Z"
              opacity="0.65"
            />
          </g>
        </svg>
        {/* a drip falling from the main droplet */}
        <span
          className="animate-drip absolute left-1/2 top-[56%] h-3 w-2 -translate-x-1/2 rounded-full"
          style={{ backgroundColor: "currentColor" }}
        />
      </div>
    </div>
  );
}

/** A small pipe elbow with water flowing through it. */
export function PipeElbowAccent({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <div className="relative h-24 w-24 sm:h-28 sm:w-28">
        <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
          <path
            d="M2 26 H60 Q74 26 74 40 V100"
            stroke="#142547"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M2 20 H58 Q68 20 68 30"
            stroke="#2c4677"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M2 26 H60 Q74 26 74 40 V100"
            stroke="#7cc4f0"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="13 21"
            className="animate-flow"
          />
        </svg>
        {/* drip from the pipe outlet */}
        <span className="animate-drip absolute left-[74%] top-[92%] h-3 w-2 -translate-x-1/2 rounded-full bg-sky-300" />
      </div>
    </div>
  );
}

const ACCENT_BUBBLES = [
  { left: "12%", size: 11, delay: "0s", dur: "6s" },
  { left: "34%", size: 15, delay: "1.2s", dur: "7.5s" },
  { left: "56%", size: 8, delay: "2.6s", dur: "6.5s" },
  { left: "74%", size: 13, delay: "0.7s", dur: "8s" },
  { left: "90%", size: 6, delay: "3.4s", dur: "5.5s" },
];

/** A pressure gauge (manometer) with a needle that swings under pressure. */
export function GaugeAccent({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <svg viewBox="0 0 64 64" className="h-16 w-16 sm:h-20 sm:w-20" fill="none">
        {/* mounting stem */}
        <rect x="28" y="46" width="8" height="16" fill="#142547" />
        <rect x="22" y="43" width="20" height="7" rx="2" fill="#142547" />
        {/* gauge body */}
        <circle cx="32" cy="26" r="22" fill="#fff" stroke="#142547" strokeWidth="3" />
        {/* ticks */}
        <g stroke="#142547" strokeWidth="2" strokeLinecap="round">
          <line x1="14" y1="20" x2="18" y2="22" />
          <line x1="20" y1="12" x2="23" y2="15" />
          <line x1="32" y1="8" x2="32" y2="12" />
          <line x1="44" y1="12" x2="41" y2="15" />
          <line x1="50" y1="20" x2="46" y2="22" />
        </g>
        {/* swinging needle */}
        <polygon
          points="30,26 34,26 32,9"
          fill="#c2703d"
          className="animate-needle"
          style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}
        />
        <circle cx="32" cy="26" r="3.5" fill="#142547" />
      </svg>
    </div>
  );
}

/** Gentle water drops falling — a subtle hero overlay. Color via bg on spans. */
const RAIN = [
  { left: "16%", delay: "0s", dur: "3.4s", w: 5, h: 12 },
  { left: "37%", delay: "1.6s", dur: "3.8s", w: 4, h: 10 },
  { left: "58%", delay: "0.7s", dur: "3.1s", w: 6, h: 14 },
  { left: "74%", delay: "2.3s", dur: "3.9s", w: 4, h: 10 },
  { left: "88%", delay: "1.1s", dur: "3.5s", w: 5, h: 12 },
];

export function FallingDrops({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {RAIN.map((d, i) => (
        <span
          key={i}
          className="animate-rain absolute top-0 rounded-full bg-white/30"
          style={{
            left: d.left,
            width: d.w,
            height: d.h,
            animationDelay: d.delay,
            animationDuration: d.dur,
          }}
        />
      ))}
    </div>
  );
}

/** A small cluster of rising bubbles. Color via `text-*`. */
export function BubblesAccent({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute h-32 w-32 ${className}`}
    >
      {ACCENT_BUBBLES.map((b, i) => (
        <span
          key={i}
          className="animate-bubble absolute bottom-0 rounded-full bg-current ring-1 ring-current"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            animationDelay: b.delay,
            animationDuration: b.dur,
          }}
        />
      ))}
    </div>
  );
}
