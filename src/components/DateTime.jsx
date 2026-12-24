import { useEffect, useState } from 'react'

const format = () => new Date()
  .toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  .replaceAll(',', '')

const DateTime = () => {
  const [now, setNow] = useState(format)
  useEffect(() => {
    const interval = setInterval(() => setNow(format()), 1000)
    return () => clearInterval(interval)
  }, [])
  return <div className="nav-item">{now}</div>
}

export default DateTime
