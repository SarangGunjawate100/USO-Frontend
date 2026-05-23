/** Decorative SVG ornaments — purely visual, no semantic content. */

/** A radiant sun / mandala used as a backdrop element. */
export function MandalaRays({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 24 });
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="100" cy="100" r="40" />
        <circle cx="100" cy="100" r="54" strokeDasharray="2 6" />
        <circle cx="100" cy="100" r="72" />
        {rays.map((_, i) => {
          const angle = (i * 360) / rays.length;
          return (
            <line
              key={i}
              x1="100"
              y1="28"
              x2="100"
              y2={i % 2 === 0 ? "8" : "16"}
              transform={`rotate(${angle} 100 100)`}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    </svg>
  );
}

/** Small symmetrical lotus flourish used to separate sections. */
export function LotusDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-saffron-500 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-saffron-300 sm:w-24" />
      <svg viewBox="0 0 48 24" className="h-5 w-10" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M24 21c-7 0-12-3.5-12-7 3 1.5 7 2.5 12 2.5S33 15.5 36 14c0 3.5-5 7-12 7Z" />
        <path d="M24 16.5c-3.5 0-5.5-3.6-5.5-8 3.2 1.4 5.5 4.4 5.5 8Z" />
        <path d="M24 16.5c3.5 0 5.5-3.6 5.5-8-3.2 1.4-5.5 4.4-5.5 8Z" />
        <path d="M24 16.5c0-4.4 1.8-7.8 0-12-1.8 4.2 0 7.6 0 12Z" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-saffron-300 sm:w-24" />
    </div>
  );
}

/** Repeating paisley/lotus-petal band used as a top/bottom border accent. */
export function PaisleyBand({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 12"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="uso-paisley" width="20" height="12" patternUnits="userSpaceOnUse">
          <path
            d="M0 12c4 0 6-3 6-6S4 0 4 4s4 3 6 3 6-3 6-7 2-3 4-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="120" height="12" fill="url(#uso-paisley)" />
    </svg>
  );
}
