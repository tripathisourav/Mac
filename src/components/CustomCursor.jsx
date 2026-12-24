// import { useEffect, useRef } from 'react'
// import { useStore, reduced } from '../store'

// const CustomCursor = () => {
//   const cursor = useStore((s) => s.cursor)
//   const dotRef = useRef(null)
//   const ringRef = useRef(null)

//   const isTouch =
//     typeof window !== 'undefined' &&
//     window.matchMedia('(pointer: coarse)').matches

//   const show = cursor && !isTouch && !reduced

//   useEffect(() => {
//     if (!show) return
//     document.body.classList.add('cursor-none')

//     const dot = dotRef.current
//     const ring = ringRef.current
//     let x = window.innerWidth / 2
//     let y = window.innerHeight / 2
//     let rx = x
//     let ry = y
//     let raf = 0

//     const onMove = (e) => {
//       x = e.clientX
//       y = e.clientY
//     }
//     const onOver = (e) => {
//       const interactive = e.target.closest('button, a, [role="button"], input')
//       ring?.classList.toggle('ring-hover', !!interactive)
//     }
//     const tick = () => {
//       rx += (x - rx) * 0.18
//       ry += (y - ry) * 0.18
//       if (dot) dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
//       if (ring) ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
//       raf = requestAnimationFrame(tick)
//     }
//     window.addEventListener('pointermove', onMove)
//     window.addEventListener('mouseover', onOver)
//     raf = requestAnimationFrame(tick)
//     return () => {
//       cancelAnimationFrame(raf)
//       window.removeEventListener('pointermove', onMove)
//       window.removeEventListener('mouseover', onOver)
//       document.body.classList.remove('cursor-none')
//     }
//   }, [show])

//   if (!show) return null

//   return (
//     <>
//       <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
//       <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
//     </>
//   )
// }

// export default CustomCursor