import { useEffect, useState } from 'react'
import './Clock.css'

export function Clock({ city, timezone }: { city: string; timezone: string }) {
  const [time, setTime] = useState(() => format(timezone))

  useEffect(() => {
    const id = window.setInterval(() => setTime(format(timezone)), 15_000)
    return () => window.clearInterval(id)
  }, [timezone])

  return (
    <div className="clock" aria-label={`Time in ${city}`}>
      <span className="clock__dot" aria-hidden />
      <span className="clock__city">{city}</span>
      <span className="clock__sep">·</span>
      <span className="clock__time">{time}</span>
    </div>
  )
}

function format(timezone: string) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', hour12: false, timeZone: timezone,
    }).format(new Date())
  } catch {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', hour12: false,
    }).format(new Date())
  }
}
