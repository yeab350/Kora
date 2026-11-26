/**
 * KoraDigital SVG Logo/Wordmark
 * Text-based logo mark that renders at any size.
 * The "K" is styled with the amber accent color.
 */
import React from 'react';

interface LogoProps {
  className?: string;
  style?: React.CSSProperties;
  /** If true, renders the full wordmark; if false, renders icon only */
  full?: boolean;
}

export default function Logo({ className = '', style, full = true }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 40"
      aria-label="Kora Digital"
      role="img"
      className={className}
      style={style}
      fill="none"
    >
      {/* K letter mark with amber accent */}
      <g>
        {/* Vertical stroke of K */}
        <rect x="0" y="4" width="5" height="32" rx="2" fill="currentColor" />
        {/* Upper diagonal of K */}
        <path
          d="M5 20 L20 4"
          stroke="var(--brand-primary, #2563EB)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Lower diagonal of K */}
        <path
          d="M5 20 L20 36"
          stroke="var(--brand-primary, #2563EB)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      {/* Wordmark: "ora Digital" */}
      {full && (
        <>
          {/* "ora" */}
          <text
            x="26"
            y="28"
            fontFamily="var(--font-inter), Inter, system-ui, sans-serif"
            fontSize="18"
            fontWeight="700"
            fill="currentColor"
            letterSpacing="-0.5"
          >
            ora
          </text>
          {/* Space and "Digital" in electric blue */}
          <text
            x="66"
            y="28"
            fontFamily="var(--font-inter), Inter, system-ui, sans-serif"
            fontSize="18"
            fontWeight="700"
            fill="var(--brand-primary, #2563EB)"
            letterSpacing="-0.5"
          >
            Digital
          </text>
        </>
      )}
    </svg>
  );
}
