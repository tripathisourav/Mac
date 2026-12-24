import { memo, useEffect, useState } from 'react'

const formatNow = () =>
  new Date()
    .toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
    .replaceAll(',', '')

/**
 * Menu-bar clock. Its look is defined by `.nav__clock` in `nav.scss`,
 * because it is part of the nav chrome rather than a standalone surface.
 */
const DateTime = memo(function DateTime() {
  const [now, setNow] = useState(formatNow)

  useEffect(() => {
    const id = setInterval(() => setNow(formatNow()), 1000)
    return () => clearInterval(id)
  }, [])

  return <span className="nav__clock">{now}</span>
})

export default DateTime
