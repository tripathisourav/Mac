/**
 * Rough device capability probe. Used to switch off non-essential
 * effects (ambient wallpaper animation, heavy magnification) on
 * low-core machines so the UI stays at 60fps.
 */
export const isLowPower = () => {
  if (typeof navigator === 'undefined') return false
  const cores = navigator.hardwareConcurrency ?? 8
  const memory = navigator.deviceMemory ?? 8
  return cores <= 4 || memory <= 4
}
