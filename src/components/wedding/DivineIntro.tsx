/**
 * DivineIntro — Full-screen splash with couple photo cutout + Enter button.
 * Shows once per session. Click the Enter button (or anywhere) to proceed.
 * Auto-dismisses after 12 s if the user doesn't interact.
 */

import { AnimatePresence, motion, useAnimation } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { wedding } from "@/config/wedding";

const SESSION_KEY = "sw_intro_seen";

// ─── Decorative petal / sparkle dots ─────────────────────────────────────────

const PETALS = [
  { top: "8%",  left: "7%",  size: 7,  delay: 0.4 },
  { top: "12%", left: "88%", size: 5,  delay: 0.9 },
  { top: "50%", left: "4%",  size: 6,  delay: 1.4 },
  { top: "52%", left: "94%", size: 5,  delay: 0.6 },
  { top: "82%", left: "10%", size: 7,  delay: 1.1 },
  { top: "78%", left: "88%", size: 6,  delay: 0.3 },
  { top: "28%", left: "2%",  size: 4,  delay: 1.7 },
  { top: "30%", left: "96%", size: 4,  delay: 2.0 },
  { top: "92%", left: "50%", size: 5,  delay: 1.3 },
  { top: "5%",  left: "50%", size: 6,  delay: 0.7 },
];

// ─── Splash screen ────────────────────────────────────────────────────────────

export function DivineIntro({
  audioRef,
  onComplete,
}: {
  audioRef?: React.RefObject<HTMLAudioElement | null>;
  onComplete: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const controls = useAnimation();
  const dismissedRef = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY)) {
      onComplete();
      return;
    }
    setVisible(true);
  }, [onComplete]);

  const dismiss = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    if (audioRef?.current) audioRef.current.play().catch(() => {});
    void controls
      .start({ opacity: 0, transition: { duration: 0.75, ease: "easeInOut" } })
      .then(() => {
        if (typeof window !== "undefined") sessionStorage.setItem(SESSION_KEY, "1");
        setVisible(false);
        onComplete();
      });
  };

  // Auto-dismiss after 12 s
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(dismiss, 12000);
    return () => clearTimeout(t);
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  // Any key to skip
  useEffect(() => {
    if (!visible) return;
    const handler = () => dismiss();
    window.addEventListener("keydown", handler, { once: true });
    return () => window.removeEventListener("keydown", handler);
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!visible) return null;

  // Pick the first couple photo available, fallback to bride photo
  const couplePhoto = "/photos/c2.jpeg";

  return (
    <AnimatePresence>
      <motion.div
        className="splash-overlay"
        animate={controls}
        initial={{ opacity: 1 }}
        role="dialog"
        aria-modal="true"
        aria-label="Wedding invitation — Swaranjali and Saurabh"
        onClick={dismiss}
      >
        {/* ── Background ───────────────────────────────────────── */}
        <div className="splash-bg" aria-hidden="true" />

        {/* ── Decorative corner borders ─────────────────────────── */}
        {(["tl","tr","bl","br"] as const).map((pos) => (
          <motion.div
            key={pos}
            className={`splash-corner splash-corner--${pos}`}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
          />
        ))}

        {/* ── Floating petal dots ───────────────────────────────── */}
        {PETALS.map((p, i) => (
          <motion.span
            key={i}
            className="splash-petal"
            aria-hidden="true"
            style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.9, 0.5, 0.9], scale: [0, 1, 0.8, 1] }}
            transition={{ delay: p.delay, duration: 1.2, repeat: Infinity, repeatDelay: 3 + p.delay }}
          />
        ))}

        {/* ── Main card ────────────────────────────────────────── */}
        <motion.div
          className="splash-card"
          initial={{ opacity: 0, y: 28, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top text */}
          <motion.div
            className="splash-top-text"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <p className="splash-mantra">॥ श्री गणेशाय नमः ॥</p>
            <p className="splash-eyebrow">Together With Their Families</p>
          </motion.div>

          {/* Couple photo oval cutout */}
          <motion.div
            className="splash-photo-wrap"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.0, ease: [0.22, 0.61, 0.36, 1] }}
          >
            {/* Outer decorative ring */}
            <div className="splash-photo-ring splash-photo-ring--outer" aria-hidden="true" />
            <div className="splash-photo-ring splash-photo-ring--inner" aria-hidden="true" />

            {/* Gold dot accents on ring */}
            {([0, 90, 180, 270] as const).map((deg, i) => (
              <motion.span
                key={i}
                className="splash-ring-dot"
                aria-hidden="true"
                style={{ "--deg": `${deg}deg` } as React.CSSProperties}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.1, duration: 0.4 }}
              />
            ))}

            {/* The photo itself */}
            <div className="splash-photo-cutout">
              <img
                src={couplePhoto}
                alt={`${wedding.bride.firstName} & ${wedding.groom.firstName}`}
                className="splash-photo-img"
                draggable={false}
              />
              {/* Vignette overlay */}
              <div className="splash-photo-vignette" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Names */}
          <motion.div
            className="splash-names-wrap"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <div className="splash-rule" aria-hidden="true">
              <i /><span>✦</span><i />
            </div>
            <h1 className="splash-names">
              {wedding.bride.firstName}
              <em>&amp;</em>
              {wedding.groom.firstName}
            </h1>
            <p className="splash-date">
              {wedding.date.displayLong} &nbsp;·&nbsp; {wedding.venue.name}
            </p>
          </motion.div>

          {/* Enter button */}
          <motion.div
            className="splash-enter-wrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <button
              className="splash-enter-btn"
              onClick={dismiss}
              aria-label="Open wedding invitation"
            >
              <span className="splash-enter-ring" />
              <span className="splash-enter-ring splash-enter-ring--2" />
              <span className="splash-enter-label">Enter</span>
            </button>
            <p className="splash-enter-hint">Tap anywhere to continue</p>
          </motion.div>
        </motion.div>

        {/* ── Gold progress bar ──────────────────────────────────── */}
        <motion.div
          className="splash-progress"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 12, ease: "linear" }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
