"use client";

import { useEffect, useState } from "react";

// 30. Maraton lađa: druga subota u kolovozu 2027., start u 17:00
const RACE_DATE = new Date("2027-08-14T17:00:00+02:00").getTime();

export default function Countdown({ title, labels }: { title: string; labels: [string, string, string, string] }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, RACE_DATE - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  const v = left === null ? ["--", "--", "--", "--"] : [String(Math.floor(left / 864e5)), pad(Math.floor((left % 864e5) / 36e5)), pad(Math.floor((left % 36e5) / 6e4)), pad(Math.floor((left % 6e4) / 1e3))];
  return (
    <div className="h-cd" aria-label={title}>
      <small>{title}</small>
      <div>
        {v.map((x, i) => (
          <span key={i}><b>{x}</b>{labels[i]}</span>
        ))}
      </div>
    </div>
  );
}
