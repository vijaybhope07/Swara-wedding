// Hand-drawn style gold line art shared across sections.

export function GaneshaIllustration({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? "ganesha-illustration"}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* crown */}
      <path d="M26 9 L32 4 L38 9" />
      <path d="M22 12 Q32 7 42 12" />
      {/* head */}
      <circle cx="32" cy="21" r="9.5" />
      {/* ears */}
      <path d="M23 17 Q14 12 15 22 Q15.5 28 23 26" />
      <path d="M41 17 Q50 12 49 22 Q48.5 28 41 26" />
      {/* trunk */}
      <path d="M30 24 Q31 30 27.5 33 Q24 36 24.5 40 Q25 44 29 43.5" />
      <path d="M29 43.5 Q32 43 33 40.5" />
      {/* tusks / blessing arms hinted */}
      <path d="M34 26 Q40 28 42 32" />
      {/* lotus base */}
      <path d="M20 49 Q32 44 44 49 Q32 55 20 49 Z" />
      <path d="M26 49 Q32 42 38 49" />
      <path d="M23 55 Q32 51 41 55" />
      <path d="M26 59 Q32 56.5 38 59" />
      {/* modak */}
      <path d="M45 38 Q48 35 51 38 Q51 41 48 41 Q45 41 45 38 Z" />
      <path d="M46 35 Q48 33 50 35" />
    </svg>
  );
}

export function MandapIllustration({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? "mandap-illustration"}
      viewBox="0 0 200 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* kalash finial */}
      <path d="M100 8 L100 2" />
      <circle cx="100" cy="12" r="4" />
      <path d="M95 16 Q100 20 105 16" />
      {/* dome */}
      <path d="M62 44 Q100 6 138 44" />
      <path d="M70 44 Q100 18 130 44" />
      <path d="M78 44 Q100 30 122 44" />
      {/* arch facade */}
      <path d="M56 44 H144" />
      <path d="M60 44 V96" />
      <path d="M140 44 V96" />
      <path d="M76 44 V96" />
      <path d="M124 44 V96" />
      <path d="M60 96 H140" />
      {/* inner arch */}
      <path d="M76 96 Q100 54 124 96" />
      {/* garlands */}
      <path d="M64 44 Q70 58 76 44" />
      <path d="M84 44 Q90 58 96 44" />
      <path d="M104 44 Q110 58 116 44" />
      <path d="M124 44 Q130 58 136 44" />
      {/* mandap stage */}
      <path d="M52 96 H148" />
      <path d="M56 104 H144" />
      <path d="M60 112 H140" />
      <path d="M64 120 H136" />
      {/* sacred fire */}
      <path d="M96 104 Q100 96 104 104 Q104 110 100 110 Q96 110 96 104 Z" />
      {/* floor petals */}
      <path d="M78 128 Q82 124 86 128 Q82 131 78 128 Z" />
      <path d="M114 128 Q118 124 122 128 Q118 131 114 128 Z" />
    </svg>
  );
}

export function Flourish({ className }: { className?: string }) {
  return (
    <div className={className ?? "section-flourish"} aria-hidden="true">
      <i />
      <span>✦</span>
      <i />
    </div>
  );
}

export function HeroPetals() {
  return (
    <div className="hero-petals" aria-hidden="true">
      {Array.from({ length: 7 }).map((_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}
