/**
 * Floating bottom glass pill shown in unobstructed 3D Orbital Stage mode (`uiMode === 'globe'`),
 * giving direct pin-drop, passes access, and one-click return to the Bento Dashboard.
 */
import { useApp } from '@/state/store'
import { Glyph, cx } from '@/ui/system'
import s from './GlobeBar.module.css'

export interface GlobeBarProps {
  onDashboard: () => void
  onPasses: () => void
}

export function GlobeBar({ onDashboard, onPasses }: GlobeBarProps) {
  const phase = useApp((st) => st.phase)
  const place = useApp((st) => st.place)
  const pinReady = useApp((st) => st.pinReady)
  const catalogCount = useApp((st) => (st.catalogReady ? 'Live orbits' : '3D Stage'))

  const headline = place ? place.label : catalogCount

  return (
    <div className={s.bar} role="region" aria-label="3D Orbital Stage controls">
      <div className={s.info}>
        <span className={s.dot} aria-hidden />
        <span className={s.label}>{headline}</span>
      </div>

      {pinReady ? (
        <button
          type="button"
          className={s.pill}
          onClick={() => useApp.getState().dropPinAtCentre()}
          title="Drop pin at globe center"
        >
          <Glyph name="reticle" size={12} />
          Pin
        </button>
      ) : null}

      {phase === 'results' ? (
        <button type="button" className={s.pill} onClick={onPasses}>
          <Glyph name="chart" size={12} />
          Passes
        </button>
      ) : null}

      <button type="button" className={cx(s.pill, s.primary)} onClick={onDashboard}>
        <Glyph name="home" size={12} />
        Dashboard
      </button>
    </div>
  )
}
