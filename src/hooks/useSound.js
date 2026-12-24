import { useMemo } from 'react'
import { useStore } from '../store'

/** Deliberately quiet — interface blips, not notification chimes. */
const VOLUME = 0.015

let audioContext = null

const getContext = () => {
  if (audioContext) return audioContext
  const AudioCtor = window.AudioContext ?? window.webkitAudioContext
  if (!AudioCtor) return null
  audioContext = new AudioCtor()
  return audioContext
}

const tone = (frequency, duration) => {
  const audio = getContext()
  if (!audio) return
  if (audio.state === 'suspended') audio.resume()

  const oscillator = audio.createOscillator()
  const gain = audio.createGain()
  const now = audio.currentTime

  oscillator.type = 'sine'
  oscillator.frequency.value = frequency
  oscillator.connect(gain).connect(audio.destination)

  // Linear ramps only — exponential ramps can clip at these volumes.
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(VOLUME, now + 0.012)
  gain.gain.linearRampToValueAtTime(0, now + duration)

  oscillator.start(now)
  oscillator.stop(now + duration)
}

const sounds = {
  /** Window opened. */
  open: (enabled) => enabled && tone(660, 0.09),
  /** Window closed. */
  close: (enabled) => enabled && tone(330, 0.11),
  /** Generic tap: dock links, menu items, desktop selection. */
  click: (enabled) => enabled && tone(520, 0.05),
}

/**
 * Bound interface sounds. Every call is a no-op while sound is off
 * (off is the default), so components never branch on the preference.
 */
export const useSound = () => {
  const enabled = useStore((state) => state.sound)
  return useMemo(
    () => ({
      open: () => sounds.open(enabled),
      close: () => sounds.close(enabled),
      click: () => sounds.click(enabled),
    }),
    [enabled]
  )
}
