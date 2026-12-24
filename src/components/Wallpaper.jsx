import { cn } from '../lib/cn'
import { isLowPower } from '../lib/device'
import './wallpaper.scss'

/** Probed once at load — the wallpaper never needs to change at runtime. */
const IS_LOW_POWER = isLowPower()

/**
 * Desktop wallpaper: layered aurora gradients with a compositor-only drift.
 * Pure CSS, so it costs nothing while windows animate on top of it.
 */
const Wallpaper = () => (
  <div className={cn('wallpaper', IS_LOW_POWER && 'wallpaper--still')} aria-hidden="true">
    <div className="wallpaper__aurora" />
    <div className="wallpaper__vignette" />
  </div>
)

export default Wallpaper
