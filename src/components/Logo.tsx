/**
 * Siket Solutions wordmark.
 * "Siket" uses currentColor so it stays readable in light and dark mode.
 * "Solutions" and the S mark use the amber/gold accent on navy.
 */
import React from 'react';

interface LogoProps {
  className?: string;
  style?: React.CSSProperties;
  /** If true, renders the full wordmark; if false, renders the S mark only */
  full?: boolean;
}

export default function Logo({ className = '', style, full = true }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={full ? '0 0 248 40' : '0 0 40 40'}
      aria-label="Siket Solutions"
      role="img"
      className={className}
      style={style}
      fill="none"
    >
      <rect x="0" y="4" width="32" height="32" rx="7" fill="#0F2D6B" />
      <text
        x="16"
        y="26.5"
        textAnchor="middle"
        fontFamily="var(--font-inter), Inter, system-ui, sans-serif"
        fontSize="18"
        fontWeight="800"
        fill="#F59E0B"
      >
        S
      </text>
      {full && (
        <>
          <text
            x="40"
            y="27"
            fontFamily="var(--font-inter), Inter, system-ui, sans-serif"
            fontSize="17"
            fontWeight="700"
            fill="currentColor"
            letterSpacing="-0.4"
          >
            Siket
          </text>
          <text
            x="92"
            y="27"
            fontFamily="var(--font-inter), Inter, system-ui, sans-serif"
            fontSize="17"
            fontWeight="600"
            fill="var(--brand-gold, #D97706)"
            letterSpacing="-0.3"
          >
            Solutions
          </text>
        </>
      )}
    </svg>
  );
}
