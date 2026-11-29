/**
 * Floating left pill dock (bottom pill on compact viewports):
 * switches smoothly between the Bento Luxury Dashboard, the Docked Passes & Timeline sheet,
 * the Unobstructed 3D Globe Stage, Time-Lapse / Archive Viewer, and About.
 */
import { useApp } from '@/state/store'
import { useTimelapseUi } from '@/state/timelapse'
import { Glyph } from '@/ui/system'
import s from './Dock.module.css'

export interface DockProps {
  onDashboard: () => void
  onPasses: () => void
  onGlobe: () => void
  onGallery: () => void
  onAbout: () => void
}

export function Dock({ onDashboard, onPasses, onGlobe, onGallery, onAbout }: DockProps) {
  const phase = useApp((st) => st.phase)
  const uiMode = useApp((st) => st.uiMode)
  const selectedPassId = useApp((st) => st.selectedPassId)
  const aboutOpen = useApp((st) => st.aboutOpen)
  const hasReport = useApp((st) => !!st.report)
  const tlOpen = useTimelapseUi((st) => !!st.open)

  const homeActive =
    !aboutOpen &&
    !tlOpen &&
    uiMode === 'dashboard' &&
    !(phase === 'results' && selectedPassId)
  const passesActive =
    !aboutOpen &&
    !tlOpen &&
    (uiMode === 'passes' || (phase === 'results' && !!selectedPassId))
  const globeActive = !aboutOpen && !tlOpen && uiMode === 'globe'
  const galleryActive = !aboutOpen && tlOpen

  return (
    <nav className={s.dock} aria-label="Workspace navigation">
      <button
        type="button"
        className={s.item}
        data-active={homeActive}
        aria-label="Dashboard overview"
        aria-current={homeActive ? 'page' : undefined}
        onClick={onDashboard}
      >
        <Glyph name="home" size={16} />
        <span className={s.tip}>Dashboard</span>
      </button>

      <button
        type="button"
        className={s.item}
        data-active={passesActive}
        aria-label={hasReport ? 'Passes & Timeline' : 'Explore live spotlight passes'}
        aria-current={passesActive ? 'page' : undefined}
        onClick={onPasses}
      >
        <Glyph name="chart" size={16} />
        <span className={s.tip}>{hasReport ? 'Passes & Timeline' : 'Explore passes'}</span>
      </button>

      <button
        type="button"
        className={s.item}
        data-active={globeActive}
        aria-label="Interactive 3D Orbital Stage"
        aria-current={globeActive ? 'page' : undefined}
        onClick={onGlobe}
      >
        <Glyph name="swap" size={16} />
        <span className={s.tip}>3D Orbital Stage</span>
      </button>

      <button
        type="button"
        className={s.item}
        data-active={galleryActive}
        aria-label="Time-Lapse & Imagery Gallery"
        aria-current={galleryActive ? 'page' : undefined}
        onClick={onGallery}
      >
        <Glyph name="grid" size={16} />
        <span className={s.tip}>Time-Lapse</span>
      </button>

      <button
        type="button"
        className={s.item}
        data-active={aboutOpen}
        aria-label="How satellitemaxxing works"
        aria-current={aboutOpen ? 'page' : undefined}
        onClick={onAbout}
      >
        <Glyph name="help" size={16} />
        <span className={s.tip}>About & Physics</span>
      </button>
    </nav>
  )
}
