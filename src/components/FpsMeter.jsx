import { useEffect, useRef, useState } from 'react'
import './fps-meter.scss'

const SAMPLE_MS = 1000

/** Dev-only FPS readout. `App` renders it behind `import.meta.env.DEV`. */
const FpsMeter = () => {
  const [fps, setFps] = useState(60)
  const framesRef = useRef(0)
  const sinceRef = useRef(0)

  useEffect(() => {
    let raf = 0
    const tick = (time) => {
      if (!sinceRef.current) sinceRef.current = time
      framesRef.current += 1
      const elapsed = time - sinceRef.current
      if (elapsed >= SAMPLE_MS) {
        setFps(Math.round((framesRef.current * SAMPLE_MS) / elapsed))
        framesRef.current = 0
        sinceRef.current = time
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <output className="fps-meter" aria-hidden="true">
      {fps} fps
    </output>
  )
}

export default FpsMeter
