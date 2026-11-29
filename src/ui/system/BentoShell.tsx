/**
 * Shared Obsidian-and-Champagne-Gold Bento Dashboard shell used by both Landing and Results Overview.
 * Keeps the lower-center globe aperture transparent and pointer-through (`stageBox` measured into the store),
 * with the glowing circular golden podium positioned directly underneath Earth's limb.
 */
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { isStacked } from '@/lib/layout'
import { useApp } from '@/state/store'
import { BentoArt, SignatureBackdrop, type ArtVariant } from './BentoArt'
import { Glyph, type GlyphName } from './Glyph'
import s from './BentoShell.module.css'

export interface BentoMiniCard {
  id: string
  label: string
  value: string
  sublabel?: string
  art?: ArtVariant
  onClick: () => void
  disabled?: boolean
}

export interface BentoFeatureCard {
  id: string
  title: string
  metric: string
  icon: GlyphName
  art: ArtVariant
  media?: ReactNode
  onClick: () => void
  ariaLabel?: string
}

export interface BentoShowcaseCard {
  title: string
  description: string
  art: ArtVariant
  onClick: () => void
}

export interface BentoTelemetry {
  heading: string
  onHeadingClick: () => void
  statusOne: {
    eyebrow: string
    value: string
    art: ArtVariant
    media?: ReactNode
    rows: readonly {
      id: string
      text: string
      metric?: string
      art?: ArtVariant
      media?: ReactNode
    }[]
  }
  statusTwo: {
    eyebrow: string
    value: string
    art: ArtVariant
    media?: ReactNode
    prompt: string
    ctaLabel: string
    onCtaClick: () => void
    ctaDisabled?: boolean
    footerText: string
    footerArt?: ArtVariant
  }
}

export interface BentoShellProps {
  eyebrow: string
  heroTitle: ReactNode
  heroSub?: ReactNode
  searchSlot: ReactNode
  primaryAction: { label: string; icon: GlyphName; onClick: () => void; disabled?: boolean }
  secondaryAction: { label: string; icon: GlyphName; onClick: () => void }
  miniCards: readonly [BentoMiniCard, BentoMiniCard]
  featureCards: readonly BentoFeatureCard[]
  leftShowcase: BentoShowcaseCard
  rightShowcase: BentoShowcaseCard
  centerStage: { title: string; subtitle: string; onClick: () => void }
  telemetry: BentoTelemetry
  /** When true, publish stageBox so CameraDirector frames the 3D Earth squarely inside the glowing podium aperture. */
  activePodium?: boolean
  searchingMobile?: boolean
}

export function BentoShell({
  eyebrow,
  heroTitle,
  heroSub,
  searchSlot,
  primaryAction,
  secondaryAction,
  miniCards,
  featureCards,
  leftShowcase,
  rightShowcase,
  centerStage,
  telemetry,
  activePodium = true,
  searchingMobile = false,
}: BentoShellProps) {
  const apertureRef = useRef<HTMLDivElement>(null)
  const compositionRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const publish = () => {
      const st = useApp.getState()
      const vw = window.innerWidth
      const vh = window.innerHeight
      const stacked = isStacked(vw, vh)
      if (!activePodium || stacked) {
        st.setStageBox(undefined)
        if (stacked && compositionRef.current) {
          const rect = compositionRef.current.getBoundingClientRect()
          if (rect.height > 0) st.setUiInsets({ bottom: Math.ceil(vh - rect.top), left: 0, right: 0 })
        }
        return
      }
      const el = apertureRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      if (r.width > 80 && r.height > 80) {
        st.setStageBox({
          x: Math.round(r.left),
          y: Math.round(r.top - 16),
          w: Math.round(r.width),
          h: Math.round(r.height - 20),
        })
        st.setUiInsets({ left: 0, right: 0, bottom: 0 })
      }
    }

    publish()
    const ro = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(publish)
    if (apertureRef.current) ro?.observe(apertureRef.current)
    if (compositionRef.current) ro?.observe(compositionRef.current)
    window.addEventListener('resize', publish)
    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', publish)
      useApp.getState().setStageBox(undefined)
      useApp.getState().setUiInsets({ bottom: 0 })
    }
  }, [activePodium])

  return (
    <div className={s.stage} data-passthrough="true" data-searching={searchingMobile ? 'true' : undefined}>
      <div ref={compositionRef} className={s.composition}>
        <div className={s.mainWrap}>
          <SignatureBackdrop className={s.signature} />
          <div className={s.mainShell}>
            <section className={s.upperGlass} aria-label={eyebrow}>
              <div className={s.header}>
                <div className={s.headLeft}>
                  <p className={s.eyebrow}>{eyebrow}</p>
                  <h1 className={s.heroTitle}>{heroTitle}</h1>
                  {heroSub ? <div className={s.heroSub}>{heroSub}</div> : null}
                </div>
                <div className={s.headerActions}>
                  <button
                    type="button"
                    className={s.goldCircleBtn}
                    onClick={primaryAction.onClick}
                    disabled={primaryAction.disabled}
                    aria-label={primaryAction.label}
                    title={primaryAction.label}
                  >
                    <Glyph name={primaryAction.icon} size={15} />
                  </button>
                  <button
                    type="button"
                    className={s.darkCircleBtn}
                    onClick={secondaryAction.onClick}
                    aria-label={secondaryAction.label}
                    title={secondaryAction.label}
                  >
                    <Glyph name={secondaryAction.icon} size={15} />
                  </button>
                </div>
              </div>

              <div className={s.searchBarWrap}>{searchSlot}</div>

              <div className={s.bentoRow}>
                <div className={s.miniStack}>
                  {miniCards.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      className={s.miniCard}
                      onClick={card.onClick}
                      disabled={card.disabled}
                    >
                      <span className={s.playThumb} aria-hidden="true">
                        {card.art ? <BentoArt variant={card.art} className={s.featureMedia} /> : null}
                        <span className={s.playDot}>
                          <Glyph name="play" size={10} />
                        </span>
                      </span>
                      <span className={s.miniText}>
                        <span className={s.miniLabel}>{card.label}</span>
                        <span className={s.miniValue}>{card.value}</span>
                        {card.sublabel ? <span className={s.miniSub}>{card.sublabel}</span> : null}
                      </span>
                    </button>
                  ))}
                </div>

                {featureCards.slice(0, 4).map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    className={s.featureCard}
                    onClick={card.onClick}
                    aria-label={card.ariaLabel ?? `${card.title}: ${card.metric}`}
                  >
                    <span className={s.featureMedia} aria-hidden="true">
                      {card.media ?? <BentoArt variant={card.art} />}
                    </span>
                    <span className={s.featureScrim} aria-hidden="true" />
                    <span className={s.squircleBadge} aria-hidden="true">
                      <Glyph name={card.icon} size={13} />
                    </span>
                    <span className={s.featureMeta}>
                      <span className={s.featureTitle}>{card.title}</span>
                      <span className={s.featureMetric}>{card.metric}</span>
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <div className={s.lowerRow}>
              <button type="button" className={s.showcaseCard} onClick={leftShowcase.onClick}>
                <div className={s.showcaseHead}>
                  <h2 className={s.showcaseTitle}>{leftShowcase.title}</h2>
                  <span className={s.chevronCircle} aria-hidden="true">
                    <Glyph name="chevron-right" size={13} />
                  </span>
                </div>
                <p className={s.showcaseDesc}>{leftShowcase.description}</p>
                <div className={s.showcaseArt} aria-hidden="true">
                  <BentoArt variant={leftShowcase.art} />
                </div>
              </button>

              <div className={s.centerStage}>
                <button type="button" className={s.podiumHeadBtn} onClick={centerStage.onClick}>
                  <span className={s.podiumTitleWrap}>
                    <h2 className={s.showcaseTitle}>{centerStage.title}</h2>
                    <p className={s.podiumSub}>{centerStage.subtitle}</p>
                  </span>
                  <span className={s.chevronCircle} aria-hidden="true">
                    <Glyph name="chevron-right" size={13} />
                  </span>
                </button>
                <div ref={apertureRef} className={s.aperture} data-podium-stage />
                <div className={s.podiumDisc} aria-hidden="true" />
              </div>

              <button type="button" className={s.showcaseCard} onClick={rightShowcase.onClick}>
                <div className={s.showcaseHead}>
                  <h2 className={s.showcaseTitle}>{rightShowcase.title}</h2>
                  <span className={s.chevronCircle} aria-hidden="true">
                    <Glyph name="chevron-right" size={13} />
                  </span>
                </div>
                <p className={s.showcaseDesc}>{rightShowcase.description}</p>
                <div className={s.showcaseArt} aria-hidden="true">
                  <BentoArt variant={rightShowcase.art} />
                </div>
              </button>
            </div>
          </div>
        </div>

        <aside className={s.telemetryPanel} aria-label={telemetry.heading}>
          <div className={s.telemetryHead}>
            <h2 className={s.telemetryHeading}>{telemetry.heading}</h2>
            <button
              type="button"
              className={s.telemetryHeadBtn}
              onClick={telemetry.onHeadingClick}
              aria-label={`Open ${telemetry.heading}`}
            >
              <Glyph name="chevron-right" size={14} />
            </button>
          </div>

          <div className={s.statusBlock}>
            <div className={s.statusTop}>
              <div>
                <div className={s.statusEyebrow}>{telemetry.statusOne.eyebrow}</div>
                <div className={s.statusValue}>{telemetry.statusOne.value}</div>
              </div>
              <div className={s.thumbSquare} aria-hidden="true">
                {telemetry.statusOne.media ?? <BentoArt variant={telemetry.statusOne.art} />}
              </div>
            </div>
            {telemetry.statusOne.rows.map((row) => (
              <div key={row.id} className={s.rowCard}>
                <p className={s.rowText}>{row.text}</p>
                {row.metric !== undefined ? <span className={s.rowMetric}>{row.metric}</span> : null}
                {row.media || row.art ? (
                  <span className={s.rowPreview} aria-hidden="true">
                    {row.media ?? <BentoArt variant={row.art!} />}
                  </span>
                ) : null}
              </div>
            ))}
          </div>

          <div className={s.statusBlock}>
            <div className={s.statusTop}>
              <div>
                <div className={s.statusEyebrow}>{telemetry.statusTwo.eyebrow}</div>
                <div className={s.statusValue}>{telemetry.statusTwo.value}</div>
              </div>
              <div className={s.thumbSquare} aria-hidden="true">
                {telemetry.statusTwo.media ?? <BentoArt variant={telemetry.statusTwo.art} />}
              </div>
            </div>
            <div className={s.rowCard}>
              <p className={s.rowText}>{telemetry.statusTwo.prompt}</p>
              <button
                type="button"
                className={s.goldCtaBtn}
                onClick={telemetry.statusTwo.onCtaClick}
                disabled={telemetry.statusTwo.ctaDisabled}
              >
                {telemetry.statusTwo.ctaLabel}
              </button>
            </div>
            <div className={s.rowCard}>
              <p className={s.rowText}>{telemetry.statusTwo.footerText}</p>
              {telemetry.statusTwo.footerArt ? (
                <span className={s.rowPreview} aria-hidden="true">
                  <BentoArt variant={telemetry.statusTwo.footerArt} />
                </span>
              ) : null}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
