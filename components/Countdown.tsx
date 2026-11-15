"use client";

import { useEffect, useState } from "react";
import { Framed } from "./Ornaments";

function remaining(target: number) {
  let diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / 864e5);
  diff %= 864e5;
  const h = Math.floor(diff / 36e5);
  diff %= 36e5;
  return { Days: d, Hours: h, Minutes: Math.floor(diff / 6e4), Seconds: Math.floor((diff % 6e4) / 1e3) };
}

export default function Countdown({ target }: { target: string }) {
  const t = new Date(target).getTime();
  // Start empty so server and client render the same markup
  const [left, setLeft] = useState<ReturnType<typeof remaining> | null>(null);

  useEffect(() => {
    setLeft(remaining(t));
    const id = setInterval(() => setLeft(remaining(t)), 1000);
    return () => clearInterval(id);
  }, [t]);

  const units = left ?? { Days: 0, Hours: 0, Minutes: 0, Seconds: 0 };
  return (
    <div className="countdown reveal">
      {Object.entries(units).map(([label, value]) => (
        <Framed key={label} name="frameRound" className="cd-unit" sizes="90px">
          <b>{left ? value : "–"}</b>
          <span>{label}</span>
        </Framed>
      ))}
    </div>
  );
}
