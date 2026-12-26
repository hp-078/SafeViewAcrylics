import type { TvSize } from '../lib/pricing';

/** The drawing is made at this size and scaled down for the others. Units are roughly centimetres. */
const DRAWN_SIZE: TvSize = 75;

/** A TV with its guard, drawn to scale so the sizes can be compared by eye. */
export function TvToScale({ size }: { size: TvSize }) {
  return (
    <svg viewBox="0 14 220 162" className="block h-auto w-full" role="img" aria-label={`Drawing of a ${size} inch TV with a guard in front, on a TV cabinet`}>
      <ellipse cx="110" cy="161" rx="110" ry="14" fill="var(--floor)" />

      {/* Outline of the largest TV, for comparison */}
      <rect x="24" y="17" width="172" height="100" rx="3" fill="none" stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="0.9" strokeDasharray="3 3" />

      <rect x="24" y="150" width="6" height="8" fill="var(--cabinet-line)" />
      <rect x="190" y="150" width="6" height="8" fill="var(--cabinet-line)" />
      <rect x="12" y="122" width="196" height="30" rx="4" fill="var(--cabinet)" />
      <path d="M77 122v30M143 122v30" stroke="var(--cabinet-line)" strokeWidth="1.2" />
      <path d="M41 137h8M106 137h8M171 137h8" stroke="var(--wall)" strokeWidth="2" strokeLinecap="round" />

      <g className="tv-to-scale" style={{ transform: `scale(${size / DRAWN_SIZE})` }}>
        <path d="M58 114l-7 8M162 114l7 8" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
        <rect x="27" y="21" width="166" height="94" rx="2.5" fill="#111827" />
        <rect x="29.5" y="23.5" width="161" height="88" rx="1" fill="#27406f" />

        {/* The guard, a little larger than the TV, with its 2 straps */}
        <rect x="24" y="17" width="172" height="100" rx="3" fill="#ffffff" fillOpacity="0.14" stroke="#ffffff" strokeWidth="1.6" />
        <path d="M48 17v100M172 17v100" stroke="#0b1020" strokeWidth="4" />

        {/* What the children drew on it */}
        <g fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <g stroke="#ffd34d">
            <circle cx="148" cy="42" r="8" />
            <path d="M148 28.5v-4M148 59.5v-4M134.5 42h-4M165.5 42h-4M138.5 32.5l-3-3M157.5 51.5l3 3M157.5 32.5l3-3M138.5 51.5l-3 3" />
          </g>
          <path stroke="#ff8a5c" d="M66 99V73l19-17 20 16v27zM80 99V84h10v15" />
          <path stroke="#8fe388" d="M57 100c10-3 18 2 28 0s20-2 30 0 22 2 32 0 12-1 16 0" />
          <g stroke="#ff9ed2">
            <circle cx="122" cy="73" r="5" />
            <path d="M122 78v11M122 89l-5 10M122 89l5 10M114 85l8-3 8 2" />
          </g>
          <g stroke="#8fd3ff">
            <circle cx="140" cy="80" r="4" />
            <path d="M140 84v8M140 92l-4 7M140 92l4 7M130 84l10 3 7-3" />
          </g>
        </g>
      </g>

      <g>
        <circle cx="184" cy="160" r="10" fill="#e8553d" />
        <path d="M175 156c6 3 12 3 18 0M175.5 165.5c5-3 12-3 17 0" fill="none" stroke="#fff5e3" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
