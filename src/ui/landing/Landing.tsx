/**
 * <Landing onSubmit enterDelay/>: phases 'idle' and 'locating'.
 * Renders the Obsidian-and-Champagne-Gold Bento Dashboard shell framed over the live interactive
 * 3D Earth podium while keeping 100% of search, geolocation, pin-drop, and curated spot launches intact.
 */
import { memo, useCallback, useEffect, useRef } from 'react'
import enLanding from '@/i18n/en/landing'
import { useMsgs } from '@/i18n/runtime'
import { DUR } from '@/lib/ease'
import { useApp, type Phase } from '@/state/store'
import type { Place } from '@/types'
import { useCatalogStatus } from '@/ui/hud/catalogStatus'
import { BentoShell, type BentoFeatureCard, type BentoMiniCard } from '@/ui/system/BentoShell'
import { fmtLat, fmtLon } from '@/ui/system'
import { localizedPlace } from './curated'
import { curatedPlace, surprisePlace } from './places'
import { SearchBox } from './SearchBox'
import { useLocate } from './useLocate'

let seen = false
let previousPhase: Phase = useApp.getState().phase
useApp.subscribe((st, prev) => {
  if (st.phase !== prev.phase) previousPhase = prev.phase
})

interface LandingProps {
  onSubmit: (place: Place) => void
  /** ms to wait before entrance holds settle after the boot curtain */
  enterDelay?: number
}

/**
 * Memoised on `enterDelay` only so App shell updates never churn landing subtrees.
 */
export const Landing = memo(LandingImpl, (a, b) => a.enterDelay === b.enterDelay)

function LandingImpl({ onSubmit: onSubmitProp, enterDelay = 0 }: LandingProps) {
  const m = useMsgs(enLanding)
  const submitRef = useRef(onSubmitProp)
  submitRef.current = onSubmitProp
  const onSubmit = useCallback((p: Place) => submitRef.current(p), [])

  const phase = useApp((st) => st.phase)
  const pin = useApp((st) => st.pin)
  const pinReady = useApp((st) => st.pinReady)
  const catalog = useCatalogStatus()
  const [first] = [(!seen && previousPhase === 'boot') || false]
  const locate = useLocate(onSubmit)
  const locating = phase === 'locating' && locate.state.kind === 'locating'
  const disabled = locating

  useEffect(() => {
    seen = true
    useApp.getState().holdMotion(enterDelay + (first ? 900 : DUR.md))
    // Mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const area51 = localizedPlace(curatedPlace('area51'))
  const centralPark = localizedPlace(curatedPlace('centralPark'))
  const giza = localizedPlace(curatedPlace('giza'))
  const palm = localizedPlace(curatedPlace('palmJumeirah'))

  const heroTitle =
    catalog.state === 'ready'
      ? `${catalog.count.toLocaleString()} orbits live`
      : catalog.state === 'error'
        ? 'Orbital tracker active'
        : 'Syncing 17,000+ orbits'

  const statusLine =
    locate.state.kind === 'locating'
      ? m.locating
      : locate.state.kind === 'error'
        ? m.locateErrors[locate.state.code]
        : pin
          ? `Pin locked at ${fmtLat(pin.lat, 2)} ${fmtLon(pin.lon, 2)}`
          : 'Search any address, lat/lon or landmark on Earth'

  const miniCards: readonly [BentoMiniCard, BentoMiniCard] = [
    {
      id: 'pin',
      label: pin ? 'Pinned target' : 'Interactive globe',
      value: pin ? `${fmtLat(pin.lat, 1)} ${fmtLon(pin.lon, 1)}` : 'Drop a pin',
      sublabel: pin ? 'Scan target' : 'Pick on globe',
      art: 'orbital',
      disabled,
      onClick: () => {
        if (pin) {
          onSubmit({
            label: `${fmtLat(pin.lat, 2)} ${fmtLon(pin.lon, 2)}`,
            sublabel: 'Dropped pin',
            lat: pin.lat,
            lon: pin.lon,
            source: 'pin',
          })
        } else {
          useApp.getState().dropPinAtCentre()
        }
      },
    },
    {
      id: 'surprise',
      label: 'Random target',
      value: 'Surprise me',
      sublabel: '40+ landmarks',
      art: 'passThumb',
      disabled,
      onClick: () => onSubmit(localizedPlace(surprisePlace())),
    },
  ]

  const featureCards: readonly BentoFeatureCard[] = [
    {
      id: 'area51',
      title: area51.label,
      metric: '37.2°N · 10 m',
      icon: 'imaged',
      art: 'desert',
      onClick: () => onSubmit(area51),
    },
    {
      id: 'central-park',
      title: centralPark.label,
      metric: '40.8°N · NYC',
      icon: 'sun',
      art: 'city',
      onClick: () => onSubmit(centralPark),
    },
    {
      id: 'giza',
      title: giza.label,
      metric: '30.0°N · Clear',
      icon: 'globe',
      art: 'optical',
      onClick: () => onSubmit(giza),
    },
    {
      id: 'palm-jumeirah',
      title: palm.label,
      metric: '25.1°N · Dubai',
      icon: 'layers',
      art: 'coastal',
      onClick: () => onSubmit(palm),
    },
  ]

  return (
    <BentoShell
      eyebrow="satellitemaxxing · 7-day orbital pass & imagery archive"
      heroTitle={heroTitle}
      heroSub={statusLine}
      searchSlot={
        <SearchBox
          onSubmit={onSubmit}
          disabled={disabled}
          metaHidden
          statusOverride={locate.state.kind === 'locating' ? m.locating : undefined}
        />
      }
      primaryAction={{
        label: locating ? m.cancelLocating : m.useMyLocation,
        icon: 'locate',
        onClick: locating ? locate.cancel : locate.start,
      }}
      secondaryAction={{
        label: 'Expand 3D Orbital Stage',
        icon: 'globe',
        onClick: () => useApp.getState().setUiMode('globe'),
      }}
      miniCards={miniCards}
      featureCards={featureCards}
      leftShowcase={{
        title: 'Time-Lapse 2015–2026',
        description: 'Inspect 11 years of clear Sentinel-2 captures & export MP4.',
        art: 'timelapse',
        onClick: () => {
          useApp.getState().setUiMode('passes')
          onSubmit(palm)
        },
      }}
      centerStage={{
        title: '3D Orbital Stage',
        subtitle: pinReady ? 'Drag to rotate · Click planet to pin' : 'Preparing live satellite halo',
        onClick: () => useApp.getState().setUiMode('globe'),
      }}
      rightShowcase={{
        title: '7-Day Overflights',
        description: 'SGP4 orbital geometry, pushbroom replay & shareable cards.',
        art: 'kintsugi',
        onClick: () => {
          useApp.getState().setUiMode('passes')
          onSubmit(localizedPlace(surprisePlace()))
        },
      }}
      telemetry={{
        heading: 'Orbital telemetry',
        onHeadingClick: () => {
          useApp.getState().setUiMode('passes')
          onSubmit(localizedPlace(surprisePlace()))
        },
        statusOne: {
          eyebrow: 'Constellation status',
          value: catalog.state === 'ready' ? 'Active' : catalog.state === 'error' ? 'Degraded' : 'Syncing…',
          art: 'orbital',
          rows: [
            {
              id: 'tracked',
              text: 'Live optical, SAR radar & weather satellites tracked in SGP4',
              metric: catalog.state === 'ready' ? catalog.count.toLocaleString() : '17k+',
            },
            {
              id: 'terminator',
              text: 'Real-time sub-solar lighting & horizon ground swaths',
              art: 'passThumb',
            },
          ],
        },
        statusTwo: {
          eyebrow: 'Target readiness',
          value: pin ? 'Pin Locked' : locating ? 'Locating…' : 'Standby',
          art: 'passThumb',
          prompt: pin
            ? `"Run a full 7-day satellite pass scan over ${fmtLat(pin.lat, 2)} ${fmtLon(pin.lon, 2)}?"`
            : '"Find which satellites photographed your exact coordinates?"',
          ctaLabel: pin ? 'Scan pin' : locating ? 'Cancel' : 'Locate me',
          onCtaClick: () => {
            if (pin) {
              onSubmit({
                label: `${fmtLat(pin.lat, 2)} ${fmtLon(pin.lon, 2)}`,
                sublabel: 'Dropped pin',
                lat: pin.lat,
                lon: pin.lon,
                source: 'pin',
              })
            } else if (locating) {
              locate.cancel()
            } else {
              locate.start()
            }
          },
          footerText: 'Zero cloud accounts required — direct STAC, GIBS & EUMETSAT archive queries',
          footerArt: 'kintsugi',
        },
      }}
    />
  )
}
