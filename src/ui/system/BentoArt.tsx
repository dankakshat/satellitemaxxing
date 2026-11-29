/**
 * Bespoke monochrome-and-champagne-gold vector artwork for BentoShell:
 *  - Backlit calligraphic `satellitemaxxing` signature peeking above the glass dashboard
 *  - Atmospheric orbital / topographic / kintsugi sphere vignettes for cards & telemetry badges
 */
export function SignatureBackdrop({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 6 700 94"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="sm-sig-grad" x1="28" y1="20" x2="672" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d9b42c" stopOpacity="0.82" />
          <stop offset="50%" stopColor="#f8df6e" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#e5be32" stopOpacity="0.86" />
        </linearGradient>
      </defs>
      {/* Continuous single-line editorial cursive wordmark: s a t e l l i t e m a x x i n g */}
      <g>
        <path
          d="M42 66c-9-11 4-28 18-28 10 0 10 10 2 16-10 7-18 16-8 23 11 6 24-11 31-22 6-9 13-13 16-5 3 7-9 21-15 19-5-1 8-18 16-19 7-1 3 15 12 18 7 3 15-13 21-28 6-16 11-29 7-30-4-1-12 22-10 40 2 14 12 15 20 3 8-11 14-19 11-24-4-4-13 7-11 18 2 10 12 12 20 1 9-12 18-41 23-47 4-5 8-1 4 12-5 15-14 35-8 43 5 8 16-3 24-21 8-17 17-42 12-43-5-1-14 25-13 43 1 14 12 15 20 2 6-10 10-18 10-20 1-1-3 16 4 20 7 4 17-11 23-25 6-14 11-27 7-28-4-1-13 23-10 41 2 12 12 13 19 0 6-10 11-20 8-22-4-2-12 10-10 19 2 10 13 10 20-1 6-8 9-16 12-14 3 2-2 15 3 17 5 2 13-16 19-16 7 0 2 16 8 16 6 0 13-17 19-15 6 2 1 16 8 17 7 1 14-16 19-16 5 0 1 14 9 16 7 2 15-15 20-16 5-1 10 6 8 14-2 8-10 13-15 8-5-4-1-16 8-16 7 0 10 13 17 15"
          stroke="url(#sm-sig-grad)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M484 48c10 8 18 17 24 24M508 47c-9 8-18 17-24 24M518 48c10 8 18 17 24 24M542 47c-9 8-18 17-24 24M554 50c-2 10-1 20 7 20 7 0 14-13 17-20-1 7-2 20 3 20 5 0 12-17 19-15 6 2 1 15 8 16 8 1 16-15 23-15 7 0 6 13 0 16-8 5-17-3-11-11M638 49c-3 12-10 30-19 35-9 4-13-5-3-12 11-7 24-11 32-15"
          stroke="url(#sm-sig-grad)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M126 30h22M284 30h22"
          stroke="url(#sm-sig-grad)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="322" cy="28" r="3.6" fill="#f8df6e" />
        <circle cx="558" cy="34" r="3.6" fill="#f8df6e" />
        <path
          d="M54 84C200 96 470 94 646 78"
          stroke="#ecc93d"
          strokeOpacity="0.4"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}

export type ArtVariant =
  | 'optical'
  | 'desert'
  | 'city'
  | 'coastal'
  | 'radar'
  | 'weather'
  | 'commercial'
  | 'timelapse'
  | 'kintsugi'
  | 'orbital'
  | 'passThumb'

export function BentoArt({ variant, className }: { variant: ArtVariant; className?: string }) {
  switch (variant) {
    case 'optical':
    case 'desert':
      return (
        <svg viewBox="0 0 220 260" fill="none" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="ba-des" cx="56%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#ecc93d" stopOpacity="0.45" />
              <stop offset="48%" stopColor="#6c5d26" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#090a0d" stopOpacity="0.96" />
            </radialGradient>
          </defs>
          <rect width="220" height="260" fill="url(#ba-des)" />
          <path d="M18 190c42-48 80-76 114-126 12-18 28 24 44 58 14 29 28 52 44 68" stroke="#f3efe6" strokeOpacity="0.18" strokeWidth="1.2" />
          <path d="M-10 212c56-62 94-94 128-140 16-21 30 19 48 56 18 35 34 62 56 80" stroke="#ecc93d" strokeOpacity="0.45" strokeWidth="1.5" />
          <polygon points="116,74 152,138 80,138" fill="none" stroke="#ecc93d" strokeOpacity="0.65" strokeWidth="1.3" />
          <circle cx="116" cy="116" r="56" stroke="#f3efe6" strokeOpacity="0.1" strokeDasharray="3 5" />
        </svg>
      )
    case 'city':
      return (
        <svg viewBox="0 0 220 260" fill="none" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="ba-cit" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#f3efe6" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#ecc93d" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#090a0d" stopOpacity="0.96" />
            </radialGradient>
          </defs>
          <rect width="220" height="260" fill="url(#ba-cit)" />
          <g stroke="#f3efe6" strokeOpacity="0.14" strokeWidth="1">
            <path d="M24 30v190M58 30v190M92 30v190M126 30v190M160 30v190M194 30v190" />
            <path d="M16 58h188M16 92h188M16 126h188M16 160h188M16 194h188" />
          </g>
          <rect x="64" y="54" width="92" height="122" rx="4" fill="#ecc93d" fillOpacity="0.16" stroke="#ecc93d" strokeOpacity="0.72" strokeWidth="1.4" />
          <circle cx="110" cy="115" r="4" fill="#ecc93d" />
          <circle cx="110" cy="115" r="24" stroke="#ecc93d" strokeOpacity="0.32" />
        </svg>
      )
    case 'coastal':
    case 'weather':
      return (
        <svg viewBox="0 0 220 260" fill="none" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="ba-cst" cx="52%" cy="44%" r="60%">
              <stop offset="0%" stopColor="#ecc93d" stopOpacity="0.42" />
              <stop offset="52%" stopColor="#262930" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#08090c" stopOpacity="0.98" />
            </radialGradient>
          </defs>
          <rect width="220" height="260" fill="url(#ba-cst)" />
          <circle cx="110" cy="118" r="68" stroke="#ecc93d" strokeOpacity="0.28" strokeWidth="1.2" />
          <path d="M110 56c36 0 64 26 64 60M110 72c28 0 48 18 48 44M110 88c18 0 32 12 32 28" stroke="#ecc93d" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M110 56c-36 0-64 26-64 60M110 72c-28 0-48 18-48 44M110 88c-18 0-32 12-32 28" stroke="#f3efe6" strokeOpacity="0.28" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="110" y1="54" x2="110" y2="176" stroke="#ecc93d" strokeOpacity="0.55" strokeWidth="1.6" />
        </svg>
      )
    case 'radar':
    case 'commercial':
      return (
        <svg viewBox="0 0 220 260" fill="none" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="ba-rad" x1="0" y1="0" x2="220" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#21242b" />
              <stop offset="60%" stopColor="#121418" />
              <stop offset="100%" stopColor="#07080b" />
            </linearGradient>
          </defs>
          <rect width="220" height="260" fill="url(#ba-rad)" />
          <circle cx="110" cy="112" r="24" stroke="#ecc93d" strokeOpacity="0.7" strokeWidth="1.4" />
          <circle cx="110" cy="112" r="52" stroke="#ecc93d" strokeOpacity="0.35" strokeDasharray="5 4" />
          <circle cx="110" cy="112" r="82" stroke="#f3efe6" strokeOpacity="0.12" />
          <path d="M32 174L188 46" stroke="#ecc93d" strokeOpacity="0.6" strokeWidth="1.4" />
          <circle cx="152" cy="76" r="4.5" fill="#ecc93d" />
        </svg>
      )
    case 'kintsugi':
      return (
        <svg viewBox="0 0 180 140" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="ba-kin" cx="42%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#2e3139" />
              <stop offset="70%" stopColor="#121317" />
              <stop offset="100%" stopColor="#07080a" />
            </radialGradient>
          </defs>
          <circle cx="96" cy="86" r="62" fill="url(#ba-kin)" stroke="#ffffff" strokeOpacity="0.08" />
          <path
            d="M44 74c24 8 44 4 58-12 10-12 24-10 42 4M52 108c22-14 40-10 56 8 10 12 20 14 34 6M82 32c6 24 0 46-18 68"
            stroke="#ecc93d"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.88"
          />
          <circle cx="102" cy="62" r="3" fill="#f8df6e" />
        </svg>
      )
    case 'timelapse':
      return (
        <svg viewBox="0 0 180 140" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="34" width="108" height="76" rx="10" fill="#121419" stroke="#ffffff" strokeOpacity="0.1" />
          <rect x="34" y="48" width="108" height="76" rx="10" fill="#181a20" stroke="#ecc93d" strokeOpacity="0.38" />
          <path d="M46 106c18-24 38-34 56-16 14 14 24 4 32-12" stroke="#ecc93d" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="112" cy="70" r="5" fill="#ecc93d" fillOpacity="0.75" />
        </svg>
      )
    case 'orbital':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="ba-orb" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#353944" />
              <stop offset="60%" stopColor="#14161b" />
              <stop offset="100%" stopColor="#08090c" />
            </radialGradient>
          </defs>
          <rect width="120" height="120" rx="22" fill="url(#ba-orb)" />
          <circle cx="60" cy="60" r="28" fill="#0d0f13" stroke="#ffffff" strokeOpacity="0.18" />
          <ellipse cx="60" cy="60" rx="46" ry="16" transform="rotate(-24 60 60)" stroke="#ecc93d" strokeWidth="1.8" />
          <circle cx="96" cy="40" r="4" fill="#f8df6e" />
        </svg>
      )
    case 'passThumb':
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <rect width="120" height="120" rx="22" fill="#111318" />
          <circle cx="60" cy="60" r="34" stroke="#ecc93d" strokeOpacity="0.45" strokeWidth="1.4" />
          <path d="M24 90L96 30" stroke="#f3efe6" strokeOpacity="0.45" strokeWidth="1.4" />
          <circle cx="60" cy="60" r="6" fill="#ecc93d" />
          <rect x="44" y="44" width="32" height="32" rx="4" stroke="#ecc93d" strokeOpacity="0.85" strokeWidth="1.2" />
        </svg>
      )
  }
}
