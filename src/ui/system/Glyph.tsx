/**
 * Custom 1px-stroke marks. The ONLY icon set in the product (see docs/DESIGN.md §1, §2).
 * Drawn on a 16×16 grid with crisp 0.5px offsets so 1px strokes land on pixels.
 *
 * The left and right arrows point along the reading (go, open, back): in a right-to-left page they mirror
 * (`data-reading`, base.css). A time axis or a sequence that runs left to right in every language draws its
 * own chevrons, so nothing here has to opt out.
 */
import type { SatCategory } from '@/types'

export type GlyphName =
  | 'imaged' // ◆ filled diamond
  | 'likely' // ◇ outline diamond
  | 'commercial' // □
  | 'radar' // □ with centre dot
  | 'weather-leo' // ○
  | 'weather-geo' // ◎ ring with tick
  | 'crewed' // ✛
  | 'other' // ·
  | 'reticle'
  | 'arrow-right'
  | 'arrow-left'
  | 'arrow-up-right'
  | 'close'
  | 'locate'
  | 'play'
  | 'pause'
  | 'share'
  | 'download'
  | 'search'
  | 'cup' // a cup with steam
  | 'home'
  | 'chart'
  | 'swap'
  | 'grid'
  | 'help'
  | 'sun'
  | 'settings'
  | 'chevron-right'
  | 'globe'
  | 'layers'

interface Props {
  name: GlyphName
  size?: number
  color?: string
  className?: string
  title?: string
}

export function Glyph({ name, size = 16, color = 'currentColor', className, title }: Props) {
  const s = { stroke: color, strokeWidth: 1, fill: 'none', vectorEffect: 'non-scaling-stroke' as const }
  const f = { fill: color }
  let body: React.ReactNode
  switch (name) {
    case 'imaged':
      body = <path d="M8 2.5 13.5 8 8 13.5 2.5 8Z" {...f} />
      break
    case 'likely':
      body = <path d="M8 2.5 13.5 8 8 13.5 2.5 8Z" {...s} />
      break
    case 'commercial':
      body = <rect x="3.5" y="3.5" width="9" height="9" {...s} />
      break
    case 'radar':
      body = (
        <>
          <rect x="3.5" y="3.5" width="9" height="9" {...s} />
          <rect x="7" y="7" width="2" height="2" {...f} />
        </>
      )
      break
    case 'weather-leo':
      body = <circle cx="8" cy="8" r="4.5" {...s} />
      break
    case 'weather-geo':
      body = (
        <>
          <circle cx="8" cy="8" r="5" {...s} />
          <circle cx="8" cy="8" r="1.5" {...f} />
          <path d="M8 0.5V3" {...s} />
        </>
      )
      break
    case 'crewed':
      body = <path d="M8 2.5v11M2.5 8h11" {...s} />
      break
    case 'other':
      body = <circle cx="8" cy="8" r="1.25" {...f} />
      break
    case 'reticle':
      body = (
        <>
          <circle cx="8" cy="8" r="4.5" {...s} />
          <path d="M8 0.5v3M8 12.5v3M0.5 8h3M12.5 8h3" {...s} />
          <circle cx="8" cy="8" r="0.9" {...f} />
        </>
      )
      break
    case 'arrow-right':
      body = <path d="M2.5 8h11M9.5 4l4 4-4 4" {...s} />
      break
    case 'arrow-left':
      body = <path d="M13.5 8h-11M6.5 4l-4 4 4 4" {...s} />
      break
    case 'arrow-up-right':
      body = <path d="M4.5 11.5l7-7M5.5 4.5h6v6" {...s} />
      break
    case 'close':
      body = <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" {...s} />
      break
    case 'locate':
      body = (
        <>
          <path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3" {...s} />
          <rect x="5.5" y="5.5" width="5" height="5" {...s} />
        </>
      )
      break
    case 'play':
      body = <path d="M4.5 3v10l8.5-5z" {...f} />
      break
    case 'pause':
      body = (
        <>
          <rect x="4" y="3" width="2.5" height="10" {...f} />
          <rect x="9.5" y="3" width="2.5" height="10" {...f} />
        </>
      )
      break
    case 'share':
      body = <path d="M8 10.5V2.5M5 5.5l3-3 3 3M3.5 8.5v5h9v-5" {...s} />
      break
    case 'download':
      body = <path d="M8 2.5v8M5 7.5l3 3 3-3M3.5 13.5h9" {...s} />
      break
    case 'cup':
      body = <path d="M2.5 7.5h9v2a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4zM11.5 8.5h1a1.5 1.5 0 0 1 0 3h-1.25M5.5 2.5v2.5M8.5 2.5v2.5" {...s} />
      break
    case 'search':
      body = (
        <>
          <circle cx="7" cy="7" r="4.5" {...s} />
          <path d="M10.5 10.5l3.5 3.5" {...s} />
        </>
      )
      break
    case 'home':
      body = <path d="M2.5 7.5 8 2.5l5.5 5v5.5a1 1 0 0 1-1 1h-3v-4h-3v4h-3a1 1 0 0 1-1-1z" {...s} strokeLinejoin="round" />
      break
    case 'chart':
      body = <path d="M3 13V9.5M6.3 13V6M9.7 13V8M13 13V3.5" {...s} strokeWidth={1.3} strokeLinecap="round" />
      break
    case 'swap':
      body = <path d="M3 5.5h10M10 3l3 2.5-3 2.5M13 10.5H3M6 8l-3 2.5L6 13" {...s} strokeLinecap="round" strokeLinejoin="round" />
      break
    case 'grid':
      body = (
        <>
          <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" {...s} />
          <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" {...s} />
          <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" {...s} />
          <rect x="9" y="9" width="4.5" height="4.5" rx="1" {...s} />
        </>
      )
      break
    case 'help':
      body = (
        <>
          <circle cx="8" cy="8" r="5.8" {...s} />
          <path d="M6.4 6.2a1.7 1.7 0 1 1 2.7 1.4c-.6.4-1.1.8-1.1 1.5" {...s} strokeLinecap="round" />
          <circle cx="8" cy="11.4" r="0.7" {...f} />
        </>
      )
      break
    case 'sun':
      body = (
        <>
          <circle cx="8" cy="8" r="3" {...s} />
          <path d="M8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.6 3.6l1 1M11.4 11.4l1 1M12.4 3.6l-1 1M4.6 11.4l-1 1" {...s} strokeLinecap="round" />
        </>
      )
      break
    case 'settings':
      body = (
        <>
          <circle cx="8" cy="8" r="2.2" {...s} />
          <path d="M8 2v1.6M8 12.4V14M2 8h1.6M12.4 8H14M3.8 3.8l1.1 1.1M11.1 11.1l1.1 1.1M12.2 3.8l-1.1 1.1M4.9 11.1l-1.1 1.1" {...s} strokeLinecap="round" />
        </>
      )
      break
    case 'chevron-right':
      body = <path d="M6 3.5 10.5 8 6 12.5" {...s} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
      break
    case 'globe':
      body = (
        <>
          <circle cx="8" cy="8" r="5.5" {...s} />
          <ellipse cx="8" cy="8" rx="2.6" ry="5.5" {...s} />
          <path d="M2.6 8h10.8" {...s} />
        </>
      )
      break
    case 'layers':
      body = <path d="M8 2.5 13.5 5.5 8 8.5 2.5 5.5Z M2.5 8.5 8 11.5l5.5-3 M2.5 11 8 14l5.5-3" {...s} strokeLinejoin="round" strokeLinecap="round" />
      break
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      shapeRendering="geometricPrecision"
      data-reading={name === 'arrow-right' || name === 'arrow-left' ? '' : undefined}
    >
      {title ? <title>{title}</title> : null}
      {body}
    </svg>
  )
}

export function glyphForCategory(c: SatCategory, imaged = false): GlyphName {
  switch (c) {
    case 'open-optical':
      return imaged ? 'imaged' : 'likely'
    case 'commercial-optical':
      return 'commercial'
    case 'radar':
      return 'radar'
    case 'weather-leo':
      return 'weather-leo'
    case 'weather-geo':
      return 'weather-geo'
    case 'crewed':
      return 'crewed'
    default:
      return 'other'
  }
}
