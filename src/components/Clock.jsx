import { useEffect, useState } from 'react';

const formatTime = (date) => {
  const hrs = String(date.getHours()).padStart(2, '0');
  const mins = String(date.getMinutes()).padStart(2, '0');
  const secs = String(date.getSeconds()).padStart(2, '0');

  return `${hrs}:${mins}:${secs}`;
};

const formatDate = (date) => {
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
};

export default function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <div className="clock">{formatTime(now)}</div>
      <div className="date">{formatDate(now)}</div>
    </div>
  );
}
