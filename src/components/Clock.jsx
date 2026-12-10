import React, { useEffect, useState } from 'react'

const formatTime = (date) => {
  const hrs = date.getHours().toString().padStart(2,'0')
  const mins = date.getMinutes().toString().padStart(2,'0')
  const secs = date.getSeconds().toString().padStart(2,'0')
  return `${hrs}:${mins}:${secs}`
}

const formatDate = (date) => {
  const options = { weekday: 'long', month: 'short', day: 'numeric' }
  return date.toLocaleDateString(undefined, options)
}

export default function Clock() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="clock-container">
      <div className="clock">{formatTime(now)}</div>
      <div className="date">{formatDate(now)}</div>
    </div>
  )
}
