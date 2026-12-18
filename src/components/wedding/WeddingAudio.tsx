/**
 * WeddingAudio — full-volume autoplay on first user gesture.
 * No UI, no mute button, no fade. Plays immediately at full volume and loops.
 */

import { useEffect, useRef, useState } from "react";

export function WeddingAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio("/audio/wedding-song.mp3");
    audio.loop = true;
    audio.volume = 1;
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  useEffect(() => {
    if (playing) return;

    const start = () => {
      const audio = audioRef.current;
      if (!audio) return;
      void audio.play().then(() => setPlaying(true)).catch(() => {
        // Browser still blocking — will retry on next gesture
      });
    };

    const events: (keyof DocumentEventMap)[] = ["click", "touchstart", "keydown"];
    events.forEach((e) => document.addEventListener(e, start, { once: true }));
    return () => events.forEach((e) => document.removeEventListener(e, start));
  }, [playing]);

  return null;
}
