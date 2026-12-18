import { useEffect, useState } from "react";

import { getMuhuratTimestamp, wedding } from "@/config/wedding";
import { Reveal } from "./Reveal";

type Remaining = { days: number; hours: number; minutes: number; seconds: number };

function computeRemaining(now: number, target: number): Remaining | null {
  const diff = target - now;
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
  };
}

const pad = (value: number) => value.toString().padStart(2, "0");

// Starts as null so SSR markup and the first client render agree; the live
// ticker only appears after mount, avoiding hydration mismatches.
export function CountdownTimer() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const target = getMuhuratTimestamp();
  const remaining = now === null ? undefined : computeRemaining(now, target);

  return (
    <section
      className="countdown-section"
      id="countdown"
      aria-labelledby="countdown-heading"
    >
      <div className="countdown-inner section-wrap">
        <Reveal>
          <span className="section-eyebrow">The Wedding Muhurat</span>
          <h2 id="countdown-heading">Counting Down To Forever</h2>
          <p className="countdown-date">
            {wedding.date.displayLong} · {wedding.date.muhuratLabelIst}
          </p>
        </Reveal>

        {remaining === undefined || remaining !== null ? (
          <Reveal delay={0.1}>
            <div className="countdown-grid" role="timer" aria-live="off">
              <div className="countdown-unit">
                <span className="countdown-number">{remaining ? pad(remaining.days) : "––"}</span>
                <span className="countdown-label">Days</span>
              </div>
              <div className="countdown-unit">
                <span className="countdown-number">{remaining ? pad(remaining.hours) : "––"}</span>
                <span className="countdown-label">Hours</span>
              </div>
              <div className="countdown-unit">
                <span className="countdown-number">{remaining ? pad(remaining.minutes) : "––"}</span>
                <span className="countdown-label">Minutes</span>
              </div>
              <div className="countdown-unit">
                <span className="countdown-number">{remaining ? pad(remaining.seconds) : "––"}</span>
                <span className="countdown-label">Seconds</span>
              </div>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={0.1}>
            <p className="countdown-begun">The Celebration of Forever Has Begun</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
