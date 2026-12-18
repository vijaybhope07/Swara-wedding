/**
 * DivineIntro — Full-screen mandap animation with couple photos.
 * Plays once per session. Click anywhere or press any key to skip.
 * Auto-dismisses after ~5.8 s.
 */

import { AnimatePresence, motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";

import { wedding } from "@/config/wedding";

const SESSION_KEY = "sw_intro_seen";

// ─── Animated SVG helpers ─────────────────────────────────────────────────────

function DrawPath({
  d, delay = 0, duration = 1.2, strokeWidth = 1.4, opacity = 1,
}: {
  d: string; delay?: number; duration?: number; strokeWidth?: number; opacity?: number;
}) {
  return (
    <motion.path
      d={d} strokeWidth={strokeWidth} strokeOpacity={opacity} fill="none"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{
        pathLength: { delay, duration, ease: [0.37, 0, 0.63, 1] },
        opacity:    { delay, duration: 0.25 },
      }}
    />
  );
}

function DrawEllipse({
  cx, cy, rx, ry, delay = 0, duration = 1, strokeWidth = 1.4,
}: {
  cx: number; cy: number; rx: number; ry: number;
  delay?: number; duration?: number; strokeWidth?: number;
}) {
  return (
    <motion.ellipse
      cx={cx} cy={cy} rx={rx} ry={ry} strokeWidth={strokeWidth} fill="none"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{
        pathLength: { delay, duration, ease: [0.37, 0, 0.63, 1] },
        opacity:    { delay, duration: 0.25 },
      }}
    />
  );
}

// ─── Portrait oval cutout ─────────────────────────────────────────────────────

function PortraitCutout({
  id, cx, cy, rx, ry, src, alt, delay,
}: {
  id: string; cx: number; cy: number; rx: number; ry: number;
  src: string; alt: string; delay: number;
}) {
  return (
    <>
      <defs>
        <clipPath id={id}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
        </clipPath>
        <radialGradient id={`vignette-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="60%" stopColor="transparent" />
          <stop offset="100%" stopColor="#FFF9F0" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      <motion.image
        href={src}
        x={cx - rx} y={cy - ry} width={rx * 2} height={ry * 2}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${id})`}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
        transition={{ delay, duration: 1.1, ease: [0.22, 0.61, 0.36, 1] }}
        aria-label={alt}
      />

      <motion.ellipse
        cx={cx} cy={cy} rx={rx} ry={ry}
        fill={`url(#vignette-${id})`} stroke="none"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.2, duration: 0.8 }}
      />

      <DrawEllipse cx={cx} cy={cy} rx={rx}     ry={ry}     delay={delay + 0.3} duration={0.9} strokeWidth={1.6} />
      <DrawEllipse cx={cx} cy={cy} rx={rx + 5} ry={ry + 5} delay={delay + 0.5} duration={0.9} strokeWidth={0.7} />

      {([[cx, cy - ry - 5], [cx, cy + ry + 5], [cx - rx - 5, cy], [cx + rx + 5, cy]] as [number,number][]).map(([ox, oy], i) => (
        <motion.circle
          key={i} cx={ox} cy={oy} r={2.2} fill="currentColor" stroke="none"
          initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 0.85, scale: 1 }}
          style={{ transformOrigin: `${ox}px ${oy}px` }}
          transition={{ delay: delay + 0.7 + i * 0.08, duration: 0.3 }}
        />
      ))}
    </>
  );
}

// ─── Mandap SVG scene ─────────────────────────────────────────────────────────

function MandapWithCoupleScene() {
  const T_FRAME      = 0.1;
  const T_BASE       = 0.4;
  const T_PILLARS    = 0.7;
  const T_DOME       = 1.0;
  const T_KALASH     = 1.6;
  const T_GARLAND    = 1.8;
  const T_INNER_ARCH = 2.0;
  const T_ORNAMENTS  = 2.3;
  const T_PHOTOS     = 2.7;

  const P1 = 95; const P2 = 170; const P3 = 330; const P4 = 405;
  const TOP_BEAM = 125; const BASE_LINE = 390;
  const APEX_X = 250; const APEX_Y = 56;

  return (
    <svg
      viewBox="0 0 500 560" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round"
      style={{ width: "100%", height: "100%" }} aria-hidden="true"
    >
      {/* Frame */}
      <DrawPath d="M18 18 H482 V542 H18 Z"   delay={T_FRAME}        duration={2.4} strokeWidth={1}   opacity={0.45} />
      <DrawPath d="M26 26 H474 V534 H26 Z"   delay={T_FRAME + 0.15} duration={2.2} strokeWidth={0.6} opacity={0.28} />
      {["M18 18 Q32 18 32 32","M482 18 Q468 18 468 32","M18 542 Q32 542 32 528","M482 542 Q468 542 468 528"].map((d) => (
        <DrawPath key={d} d={d} delay={T_FRAME + 2.3} duration={0.5} strokeWidth={1.5} />
      ))}

      {/* Platform */}
      <DrawPath d={`M55 ${BASE_LINE+32} H445`}     delay={T_BASE}        duration={1.1} strokeWidth={1.3} />
      <DrawPath d={`M68 ${BASE_LINE+22} H432`}     delay={T_BASE+0.1}    duration={1.0} strokeWidth={1}   />
      <DrawPath d={`M${P1} ${BASE_LINE} H${P4}`}   delay={T_BASE+0.2}    duration={0.9} strokeWidth={1.3} />
      <DrawPath d={`M${P1} ${BASE_LINE+10} H${P4}`}delay={T_BASE+0.25}   duration={0.9} strokeWidth={0.8} />
      <DrawEllipse cx={250} cy={BASE_LINE+11} rx={6} ry={8} delay={T_BASE+1} duration={0.6} />
      <DrawPath d="M210 420 Q215 412 220 420 Q215 428 210 420 Z" delay={T_ORNAMENTS+0.4} duration={0.5} strokeWidth={1} />
      <DrawPath d="M280 420 Q285 412 290 420 Q285 428 280 420 Z" delay={T_ORNAMENTS+0.4} duration={0.5} strokeWidth={1} />

      {/* Pillars */}
      <DrawPath d={`M${P1} ${TOP_BEAM} V${BASE_LINE}`} delay={T_PILLARS}      duration={0.9} strokeWidth={1.4} />
      <DrawPath d={`M${P2} ${TOP_BEAM} V${BASE_LINE}`} delay={T_PILLARS+0.1}  duration={0.9} strokeWidth={1.4} />
      <DrawPath d={`M${P3} ${TOP_BEAM} V${BASE_LINE}`} delay={T_PILLARS+0.1}  duration={0.9} strokeWidth={1.4} />
      <DrawPath d={`M${P4} ${TOP_BEAM} V${BASE_LINE}`} delay={T_PILLARS}      duration={0.9} strokeWidth={1.4} />
      <DrawPath d={`M${P1} ${TOP_BEAM} H${P4}`}        delay={T_PILLARS+0.3}  duration={0.9} strokeWidth={1.3} />

      {/* Dome arches */}
      <DrawPath d={`M${P1} ${TOP_BEAM} Q${APEX_X} 20 ${P4} ${TOP_BEAM}`}           delay={T_DOME}     duration={1.3} strokeWidth={1.4} />
      <DrawPath d={`M${P1+18} ${TOP_BEAM} Q${APEX_X} 38 ${P4-18} ${TOP_BEAM}`}     delay={T_DOME+0.1} duration={1.2} strokeWidth={1}   />
      <DrawPath d={`M${P1+36} ${TOP_BEAM} Q${APEX_X} 56 ${P4-36} ${TOP_BEAM}`}     delay={T_DOME+0.2} duration={1.1} strokeWidth={0.8} />

      {/* Kalash */}
      <DrawPath d={`M${APEX_X} ${APEX_Y} L${APEX_X} ${APEX_Y-20}`}                       delay={T_KALASH}     duration={0.5} strokeWidth={1.4} />
      <DrawEllipse cx={APEX_X} cy={APEX_Y-26} rx={8} ry={10}                             delay={T_KALASH+0.3} duration={0.6} />
      <DrawPath d={`M${APEX_X-8} ${APEX_Y-20} Q${APEX_X} ${APEX_Y-16} ${APEX_X+8} ${APEX_Y-20}`} delay={T_KALASH+0.7} duration={0.4} />

      {/* Garland scallops */}
      {Array.from({ length: 8 }).map((_, i) => {
        const x1 = P1 + (P4-P1)*(i/8);
        const x2 = P1 + (P4-P1)*((i+1)/8);
        const mx = (x1+x2)/2;
        return <DrawPath key={i} d={`M${x1.toFixed(1)} ${TOP_BEAM} Q${mx.toFixed(1)} ${TOP_BEAM+20} ${x2.toFixed(1)} ${TOP_BEAM}`} delay={T_GARLAND+i*0.07} duration={0.5} strokeWidth={1} />;
      })}

      {/* Inner arch + centre divider */}
      <DrawPath d={`M${P2} ${BASE_LINE} Q${APEX_X} ${TOP_BEAM+80} ${P3} ${BASE_LINE}`} delay={T_INNER_ARCH}     duration={1.1} strokeWidth={1.3} />
      <DrawPath d={`M248 ${TOP_BEAM+10} V${BASE_LINE}`} delay={T_INNER_ARCH+0.4} duration={0.7} strokeWidth={0.9} opacity={0.5} />
      <DrawPath d={`M252 ${TOP_BEAM+10} V${BASE_LINE}`} delay={T_INNER_ARCH+0.4} duration={0.7} strokeWidth={0.9} opacity={0.5} />

      {/* Petal ornaments on pillars */}
      {[P1, P4].map((px) =>
        [160, 220, 280, 340].map((py) => (
          <DrawPath key={`${px}-${py}`}
            d={`M${px-6} ${py} Q${px} ${py-7} ${px+6} ${py} Q${px} ${py+7} ${px-6} ${py} Z`}
            delay={T_ORNAMENTS+(py-160)*0.03} duration={0.4} strokeWidth={1}
          />
        ))
      )}
      {[70,110,390,430].map((x) => (
        <DrawEllipse key={x} cx={x} cy={T_PILLARS+90} rx={5} ry={5} delay={T_ORNAMENTS} duration={0.4} strokeWidth={0.9} />
      ))}

      {/* Couple portrait ovals */}
      <PortraitCutout id="bride-oval" cx={170} cy={262} rx={60} ry={80}
        src={wedding.bride.photo ?? "/photos/bride.jpg"}
        alt={`${wedding.bride.fullName} — ${wedding.bride.role}`}
        delay={T_PHOTOS}
      />
      <PortraitCutout id="groom-oval" cx={330} cy={262} rx={60} ry={80}
        src={wedding.groom.photo ?? "/photos/groom.jpg"}
        alt={`${wedding.groom.fullName} — ${wedding.groom.role}`}
        delay={T_PHOTOS + 0.25}
      />

      {/* Name labels */}
      <motion.text x={170} y={362} textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="13" fontStyle="italic" fill="currentColor"
        initial={{ opacity: 0 }} animate={{ opacity: 0.9 }}
        transition={{ delay: T_PHOTOS+1.1, duration: 0.7 }}>
        {wedding.bride.firstName}
      </motion.text>
      <motion.text x={330} y={362} textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="13" fontStyle="italic" fill="currentColor"
        initial={{ opacity: 0 }} animate={{ opacity: 0.9 }}
        transition={{ delay: T_PHOTOS+1.3, duration: 0.7 }}>
        {wedding.groom.firstName}
      </motion.text>

      {/* Gold ampersand */}
      <motion.text x={250} y={275} textAnchor="middle"
        fontFamily="'Playfair Display', Georgia, serif" fontSize="32" fontStyle="italic" fill="currentColor"
        initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
        style={{ transformOrigin: "250px 275px" }}
        transition={{ delay: T_PHOTOS+0.6, duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}>
        &amp;
      </motion.text>
    </svg>
  );
}

// ─── Main overlay ─────────────────────────────────────────────────────────────

export function DivineIntro({ onComplete }: { onComplete: () => void }) {
  const [visible, setVisible] = useState(false);
  const controls = useAnimation();

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY)) {
      onComplete();
      return;
    }
    setVisible(true);
  }, [onComplete]);

  const dismiss = () => {
    void controls
      .start({ opacity: 0, transition: { duration: 0.65, ease: "easeInOut" } })
      .then(() => {
        if (typeof window !== "undefined") sessionStorage.setItem(SESSION_KEY, "1");
        setVisible(false);
        onComplete();
      });
  };

  // Auto-dismiss after ~5.8 s
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(dismiss, 5800);
    return () => clearTimeout(t);
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  // Any key skips
  useEffect(() => {
    if (!visible) return;
    const handler = () => dismiss();
    window.addEventListener("keydown", handler, { once: true });
    return () => window.removeEventListener("keydown", handler);
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="divine-intro"
        animate={controls}
        initial={{ opacity: 1 }}
        role="dialog"
        aria-modal="true"
        aria-label="Wedding intro — Swaranjali and Saurabh"
        onClick={dismiss}
      >
        <div className="divine-bg" aria-hidden="true" />

        <motion.div
          className="divine-art"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <MandapWithCoupleScene />
        </motion.div>

        <motion.div
          className="divine-text"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.9, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          <p className="divine-mantra">॥ श्री गणेशाय नमः ॥</p>
          <p className="divine-blessing">Together With Their Families</p>
          <p className="divine-names">Swaranjali &amp; Saurabh</p>
          <p className="divine-date">01 · 01 · 2027 · Satara</p>
        </motion.div>

        <motion.p
          className="divine-skip"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        >
          Tap anywhere to continue
        </motion.p>

        <motion.div
          className="divine-progress"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 5.8, ease: "linear" }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
