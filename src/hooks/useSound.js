// let ctx = null

// const getCtx = () => {
//   if (ctx) return ctx
//   const AC = window.AudioContext || window.webkitAudioContext
//   if (!AC) return null
//   ctx = new AC()
//   return ctx
// }

// const tone = (freq, duration, volume = 0.03, type = 'sine') => {
//   const c = getCtx()
//   if (!c) return
//   const osc = c.createOscillator()
//   const gain = c.createGain()
//   osc.type = type
//   osc.frequency.value = freq
//   osc.connect(gain).connect(c.destination)
//   gain.gain.setValueAtTime(0, c.currentTime)
//   gain.gain.linearRampToValueAtTime(volume, c.currentTime + 0.01)
//   gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration)
//   osc.start(c.currentTime)
//   osc.stop(c.currentTime + duration)
// }

// export const sounds = {
//   open: (on) => on && tone(660, 0.09, 0.025),
//   close: (on) => on && tone(300, 0.12, 0.03),
//   click: (on) => on && tone(500, 0.05, 0.02),
//   error: (on) => on && tone(180, 0.2, 0.04, 'sawtooth'),
//   boot: (on) => {
//     if (!on) return
//     ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
//       setTimeout(() => tone(f, 0.25, 0.02), i * 110)
//     )
//   },
// }