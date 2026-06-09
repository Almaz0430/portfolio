import { useEffect, useRef, useState } from "react";

const TZ = "Asia/Almaty";
const LABEL = "ASTANA";

function format() {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: TZ,
  }).format(new Date());
}

export function LocalClock({ className }: { className?: string }) {
  const [time, setTime] = useState(format);
  const intervalRef = useRef<number | undefined>(undefined);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    // Sync to the next minute boundary, then update every minute.
    const now = new Date();
    const msToNextMinute =
      (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    timeoutRef.current = window.setTimeout(() => {
      setTime(format());
      intervalRef.current = window.setInterval(
        () => setTime(format()),
        60_000
      );
    }, msToNextMinute);

    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <span className={className}>
      <span className="tabular-nums">{time}</span>
      <span className="mx-2 text-bone/25">/</span>
      <span>{LABEL}</span>
    </span>
  );
}
