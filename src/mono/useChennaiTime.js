import { useEffect, useState } from 'react';

const fmt = () =>
  new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });

/** Current time in Chennai (HH:MM), refreshed every 10 seconds. */
export function useChennaiTime() {
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 10000);
    return () => clearInterval(id);
  }, []);
  return t;
}
