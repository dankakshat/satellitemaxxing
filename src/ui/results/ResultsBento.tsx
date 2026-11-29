/**
 * Luxury Bento Overview inside ResultsView (`uiMode === 'dashboard'` and no active pass detail).
 * Displays live SGP4 computing progress or settled 7-day report telemetry, real toned satellite
 * imagery cards, geostationary watcher counts, one-click Time-Lapse, Share card, and Pushbroom Replay
 * while framing the interactive 3D Earth right above the glowing champagne-gold podium.
 */
import enApp from '@/i18n/en/app'
import enEngine from '@/i18n/en/engine'
import { refText } from '@/i18n/messageRef'
import { useApp } from '@/state/store'
import { useTimelapseUi } from '@/state/timelapse'
import type { Pass, Place } from '@/types'
import { SearchBox } from '@/ui/landing/SearchBox'
import { BentoShell, type BentoFeatureCard, type BentoMiniCard } from '@/ui/system/BentoShell'
import { fmtLat, fmtLon } from '@/ui/system'
import { Img } from './Img'
import { startReplay } from './actions'
import { cardUrl, thumbUrl, type Photo } from './lib/photos'
import type { ResultsModel } from './model'
import { placeName } from './placeName'
import { hasTimelapse, loadTimelapse } from './TimelapseEntry'

const PROGRESS_NS = { app: enApp, engine: enEngine }

export interface ResultsBentoProps {
  place?: Place
  model?: ResultsModel
  computing: boolean
  onSelect: (p: Pass) => void
  onShareWeek: () => void
  onSearch?: (place: Place) => void
  onBack: () => void
}

function progressLabel(msg: unknown): string {
  if (!msg) return 'Calculating SGP4 orbits & satellite image archives…'
  if (typeof msg === 'string') return msg
  if (typeof msg === 'object' && msg !== null && 'id' in msg) {
    return refText(msg as { id: string; params?: Record<string, string | number | boolean> }, PROGRESS_NS) ?? 'Scanning satellites…'
  }
  return 'Scanning satellites…'
}

export function ResultsBento({ place, model, computing, onSelect, onShareWeek, onSearch, onBack }: ResultsBentoProps) {
  const progress = useApp((st) => st.progress)
  const pinReady = useApp((st) => st.pinReady)

  const name = place ? placeName(place) : 'Selected target'
  const coords = place ? `${fmtLat(place.lat, 2)} ${fmtLon(place.lon, 2)}` : 'Live orbit scan'
  const pct = progress?.fraction !== undefined ? Math.round(progress.fraction * 100) : undefined

  const openPasses = () => useApp.getState().setUiMode('passes')
  const openGlobe = () => useApp.getState().setUiMode('globe')

  const photos = model?.photos ?? []
  const opticalPhoto = model?.cover?.photo ?? photos.find((p) => p.kind === 'detailed')
  const mosaicPhoto = photos.find((p) => p.kind === 'mosaic' && p.key !== opticalPhoto?.key)
  const radarPhoto = photos.find((p) => p.kind === 'radar' && p.key !== opticalPhoto?.key)
  const geoPhoto = photos.find((p) => p.kind === 'geo' && p.key !== opticalPhoto?.key)

  const pickedKeys = new Set(
    [opticalPhoto?.key, mosaicPhoto?.key, radarPhoto?.key, geoPhoto?.key].filter(Boolean) as string[],
  )
  const fallbackExtra = (exclude?: Photo): Photo | undefined => {
    const next = photos.find((p) => p.key !== exclude?.key && !pickedKeys.has(p.key))
    if (next) pickedKeys.add(next.key)
    return next
  }

  const slot1 = opticalPhoto ?? fallbackExtra()
  const slot2 = mosaicPhoto ?? fallbackExtra(slot1)
  const slot3 = radarPhoto ?? fallbackExtra(slot2)
  const slot4 = geoPhoto ?? fallbackExtra(slot3)

  const openPhotoPass = (photo?: Photo) => {
    if (photo?.pass) {
      onSelect(photo.pass)
      return
    }
    openPasses()
  }

  const leadPass =
    model?.best?.pass ??
    opticalPhoto?.pass ??
    photos.find((p) => !!p.pass)?.pass ??
    model?.report.passes.find((p) => p.verdict === 'imaged' || p.verdict === 'likely') ??
    model?.report.passes[0]

  const canTimelapse = model ? hasTimelapse(model) : false
  const handleTimelapse = () => {
    if (canTimelapse) {
      void loadTimelapse().catch(() => undefined)
      useTimelapseUi.getState().show('results')
      return
    }
    openPasses()
  }

  const metricForPhoto = (p: Photo | undefined, fallback: string) => {
    if (!p) return fallback
    if (p.kind === 'radar') return 'SAR · 20 m'
    if (p.capture.cloudCoverPct !== undefined) return `${Math.round(p.capture.cloudCoverPct)}% cloud · ${p.capture.gsdM} m`
    return model && p.pass ? model.times(p.pass).day : `${p.capture.gsdM} m`
  }

  const featureCards: readonly BentoFeatureCard[] = [
    {
      id: 'slot-optical',
      title: slot1 ? slot1.capture.platform.toUpperCase() : 'OPTICAL 10-30M',
      metric: computing && !slot1 ? 'Scanning STAC…' : metricForPhoto(slot1, 'No optical pass'),
      icon: 'imaged',
      art: 'optical',
      media: slot1 ? <Img view="hero" url={cardUrl(slot1.capture)} alt={slot1.capture.platform} /> : undefined,
      onClick: () => openPhotoPass(slot1),
    },
    {
      id: 'slot-weather',
      title: slot2 ? slot2.capture.platform.toUpperCase() : 'VIIRS / MODIS',
      metric: computing && !slot2 ? 'Checking GIBS…' : metricForPhoto(slot2, model ? `${model.report.counts.likely} daytime` : 'Daily mosaics'),
      icon: 'sun',
      art: 'weather',
      media: slot2 ? <Img view="hero" url={cardUrl(slot2.capture)} alt={slot2.capture.platform} /> : undefined,
      onClick: () => openPhotoPass(slot2),
    },
    {
      id: 'slot-radar',
      title: slot3 ? slot3.capture.platform.toUpperCase() : 'SENTINEL-1 SAR',
      metric: computing && !slot3 ? 'Checking radar…' : metricForPhoto(slot3, model ? `${model.report.passes.filter((p) => p.verdict === 'could').length} commercial` : 'All-weather'),
      icon: 'globe',
      art: 'radar',
      media: slot3 ? <Img view="hero" url={cardUrl(slot3.capture)} alt={slot3.capture.platform} /> : undefined,
      onClick: () => openPhotoPass(slot3),
    },
    {
      id: 'slot-geo',
      title: slot4 ? slot4.capture.platform.toUpperCase() : 'GEO WATCHERS',
      metric:
        computing && !slot4
          ? 'Checking geo…'
          : slot4
            ? metricForPhoto(slot4, 'Full-disc')
            : model
              ? `${model.report.geo.length} continuous`
              : 'Every 10 min',
      icon: 'layers',
      art: 'coastal',
      media: slot4 ? <Img view="hero" url={cardUrl(slot4.capture)} alt={slot4.capture.platform} /> : undefined,
      onClick: () => openPhotoPass(slot4),
    },
  ]

  const miniCards: readonly [BentoMiniCard, BentoMiniCard] = [
    {
      id: 'best-pass',
      label: leadPass ? 'Sharpest pass' : 'Orbital scan',
      value: leadPass && model ? model.meta(leadPass.norad).name : computing ? (pct !== undefined ? `${pct}% synced` : 'Running…') : 'All passes',
      sublabel: leadPass && model ? `${model.times(leadPass).day} · ${model.times(leadPass).time}` : 'Inspect trajectory',
      art: 'passThumb',
      onClick: () => (leadPass ? onSelect(leadPass) : openPasses()),
    },
    {
      id: 'all-passes',
      label: 'Full breakdown',
      value: model ? `${model.report.passes.length.toLocaleString()} passes` : 'Computing…',
      sublabel: model ? `${model.photos.length} imgs · ${model.report.geo.length} geo` : 'Optical · SAR · Geo',
      art: 'orbital',
      onClick: openPasses,
    },
  ]

  const heroTitle = computing
    ? `${name}${pct !== undefined ? ` · ${pct}%` : ''}`
    : model
      ? `${name} · ${model.report.passes.length.toLocaleString()} passes`
      : name

  const heroSub = computing
    ? progressLabel(progress?.message)
    : model
      ? `${model.photos.length} captures matched · ${model.report.geo.length} continuous geo imagers · ${model.tzLabel}`
      : coords

  const statusValue = computing
    ? 'Scanning…'
    : model?.cover?.why === 'closest'
      ? 'Clear Capture'
      : model?.cover?.why === 'lastClear'
        ? 'Clear Archive'
        : model?.cover?.why === 'clouded'
          ? 'Clouded Skies'
          : photos.length
            ? 'Imagery Ready'
            : 'Tracked'

  const leadSatName = leadPass && model ? model.meta(leadPass.norad).name : 'Standby'
  const thumbSource = model?.cover?.photo ?? slot1

  return (
    <BentoShell
      eyebrow={`satellitemaxxing · ${coords}${place?.sublabel ? ` · ${place.sublabel}` : ''}`}
      heroTitle={heroTitle}
      heroSub={heroSub}
      searchSlot={
        <SearchBox
          onSubmit={(next) => onSearch?.(next)}
          metaHidden
          placeholder="Search city or coordinates…"
        />
      }
      primaryAction={{
        label: canTimelapse ? 'Play 2015–2026 Time-Lapse' : leadPass ? 'Replay best pass on globe' : 'Open passes list',
        icon: 'play',
        onClick: () => {
          if (canTimelapse) {
            handleTimelapse()
            return
          }
          if (leadPass) {
            onSelect(leadPass)
            startReplay(leadPass)
            return
          }
          openPasses()
        },
      }}
      secondaryAction={{
        label: model ? 'Share postcard card' : 'Reset search',
        icon: model ? 'share' : 'search',
        onClick: () => (model ? onShareWeek() : onBack()),
      }}
      miniCards={miniCards}
      featureCards={featureCards}
      leftShowcase={{
        title: canTimelapse ? 'Time-Lapse 2015–2026' : 'Browse All Passes',
        description: canTimelapse
          ? 'Watch clear Sentinel-2 frames across 11 years & export MP4.'
          : 'Inspect every SGP4 flyover, cloud rating & swath width.',
        art: 'timelapse',
        onClick: handleTimelapse,
      }}
      centerStage={{
        title: '3D Orbital Stage',
        subtitle: pinReady ? 'Click planet or > for full 3D' : 'Interactive WebGL Earth',
        onClick: openGlobe,
      }}
      rightShowcase={{
        title: '7-Day Timeline & Passes',
        description: model
          ? `${model.report.passes.length} overflights · ${model.report.geo.length} continuous imagers.`
          : 'Waiting for SGP4 propagation…',
        art: 'kintsugi',
        onClick: openPasses,
      }}
      telemetry={{
        heading: 'Pass telemetry',
        onHeadingClick: openPasses,
        statusOne: {
          eyebrow: 'Sky & imaging clarity',
          value: statusValue,
          art: 'orbital',
          media: thumbSource ? <Img view="shared" url={thumbUrl(thumbSource.capture)} alt={thumbSource.capture.platform} /> : undefined,
          rows: [
            {
              id: 'captures-row',
              text: model
                ? 'Verified STAC, GIBS mosaics & SAR radar captures in window'
                : 'Propagating orbital intersections over target',
              metric: model ? String(model.photos.length) : pct !== undefined ? `${pct}%` : '—',
            },
            {
              id: 'geo-row',
              text: model
                ? `${model.report.geo.length} geostationary imagers watching every ~10 min`
                : 'Resolving visible GOES / Himawari / Meteosat disc',
              art: 'passThumb',
              media: slot4 ? <Img view="geo" url={thumbUrl(slot4.capture)} alt={slot4.capture.platform} /> : undefined,
            },
          ],
        },
        statusTwo: {
          eyebrow: 'Pushbroom capture',
          value: leadSatName,
          art: 'passThumb',
          media: leadPass && thumbSource ? <Img view="detail" url={thumbUrl(thumbSource.capture)} alt={leadSatName} /> : undefined,
          prompt: leadPass
            ? `"Replay ${leadSatName} swath scan live over ${name}?"`
            : '"View full 7-day timeline & continuous weather scans?"',
          ctaLabel: leadPass ? 'Replay pass' : 'Open list',
          onCtaClick: () => {
            if (leadPass) {
              onSelect(leadPass)
              startReplay(leadPass)
              return
            }
            openPasses()
          },
          ctaDisabled: computing && !leadPass,
          footerText: 'Export HD share card or inspect 10 m UTM satellite crops',
          footerArt: 'kintsugi',
        },
      }}
    />
  )
}
