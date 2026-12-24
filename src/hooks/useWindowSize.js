import { useState } from 'react'
import { useEventListener } from './useEventListener'

const readSize = () => ({ width: window.innerWidth, height: window.innerHeight })

/** Live viewport size, used for maximised windows and the touch layout. */
export const useWindowSize = () => {
  const [size, setSize] = useState(readSize)
  useEventListener('resize', () => setSize(readSize()))
  return size
}
