import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { reduced } from '../store'

gsap.registerPlugin(useGSAP)

/** onDone: called once, when the sequence ends or is skipped by a click */
const Boot = ({ onDone }) => {
  const root = useRef(null)
  const finish = () => {
    try { sessionStorage.setItem('booted', '1') } catch { /* storage blocked */ }
    onDone()
  }
  useGSAP(() => {
    if (reduced) return void finish()
    gsap.timeline({ onComplete: finish })
      .from('img', { opacity: 0, scale: 0.8, duration: 0.4, ease: 'power3.out' })
      .from('i', { scaleX: 0, duration: 1.4, ease: 'power2.inOut' })
      .to(root.current, { opacity: 0, duration: 0.35 })
  }, { scope: root })

  return (
    <div className="boot" ref={root} onClick={finish}>
      <img src="/navbar-icons/apple.svg" alt="" />
      <div className="bar"><i /></div>
    </div>
  )
}

export default Boot
