// Hand-drawn gold line-art illustrations, one per wedding event.
// Each is a self-contained SVG that fills its container.

/** SUPARI–SAKHARPAN — betel nut on a brass plate with flowers */
export function SupariIllustration() {
  return (
    <svg viewBox="0 0 120 110" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" style={{ width: "100%", height: "100%" }}>
      {/* brass plate / tray */}
      <ellipse cx="60" cy="78" rx="46" ry="12" />
      <ellipse cx="60" cy="75" rx="46" ry="12" />
      <path d="M14 75 Q14 88 60 90 Q106 88 106 75" />
      {/* betel nut pile */}
      <ellipse cx="60" cy="68" rx="18" ry="8" />
      <ellipse cx="52" cy="63" rx="6" ry="10" strokeWidth="1.1" />
      <ellipse cx="60" cy="61" rx="6" ry="10" strokeWidth="1.1" />
      <ellipse cx="68" cy="63" rx="6" ry="10" strokeWidth="1.1" />
      {/* sugar crystals */}
      <circle cx="38" cy="72" r="2.5" />
      <circle cx="82" cy="72" r="2.5" />
      <circle cx="45" cy="74" r="1.5" />
      <circle cx="75" cy="74" r="1.5" />
      {/* marigold flowers left */}
      <circle cx="28" cy="55" r="8" />
      <path d="M28 47 Q32 52 28 57 Q24 52 28 47Z" />
      <path d="M20 55 Q25 51 30 55 Q25 59 20 55Z" />
      <path d="M28 47 Q22 52 28 57" strokeWidth="0.8" />
      <circle cx="28" cy="55" r="3" fill="currentColor" fillOpacity="0.15" />
      {/* marigold flowers right */}
      <circle cx="92" cy="55" r="8" />
      <path d="M92 47 Q96 52 92 57 Q88 52 92 47Z" />
      <path d="M84 55 Q89 51 94 55 Q89 59 84 55Z" />
      <circle cx="92" cy="55" r="3" fill="currentColor" fillOpacity="0.15" />
      {/* leaf */}
      <path d="M54 46 Q60 36 66 46 Q60 50 54 46Z" />
      <path d="M60 36 L60 46" strokeWidth="0.9" />
      {/* auspicious dots */}
      <circle cx="60" cy="22" r="2" />
      <circle cx="50" cy="26" r="1.5" />
      <circle cx="70" cy="26" r="1.5" />
      {/* title ornament line */}
      <path d="M30 100 Q60 96 90 100" strokeWidth="0.8" strokeDasharray="3 2" />
    </svg>
  );
}

/** ENGAGEMENT — two hands exchanging rings with floral arch */
export function EngagementIllustration() {
  return (
    <svg viewBox="0 0 120 110" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" style={{ width: "100%", height: "100%" }}>
      {/* floral arch top */}
      <path d="M20 20 Q60 4 100 20" />
      <path d="M24 22 Q60 8 96 22" strokeWidth="0.8" />
      {/* arch flowers */}
      <circle cx="20" cy="20" r="5" /><circle cx="20" cy="20" r="2" fill="currentColor" fillOpacity="0.18" />
      <circle cx="100" cy="20" r="5" /><circle cx="100" cy="20" r="2" fill="currentColor" fillOpacity="0.18" />
      <circle cx="60" cy="8" r="5" /><circle cx="60" cy="8" r="2" fill="currentColor" fillOpacity="0.18" />
      <circle cx="40" cy="12" r="3.5" />
      <circle cx="80" cy="12" r="3.5" />
      {/* groom hand (left) */}
      <path d="M28 90 Q26 75 30 65 Q32 58 38 56" />
      <path d="M28 90 Q30 76 34 67 Q36 60 38 56" />
      {/* fingers */}
      <path d="M34 67 Q33 58 35 54" />
      <path d="M37 65 Q36 56 38 52" />
      <path d="M40 65 Q40 56 41 52" />
      <path d="M43 66 Q44 58 44 54" />
      {/* groom ring */}
      <circle cx="35" cy="54" r="3" />
      <circle cx="35" cy="54" r="1.5" fill="currentColor" fillOpacity="0.2" />
      {/* bride hand (right) */}
      <path d="M92 90 Q94 75 90 65 Q88 58 82 56" />
      <path d="M92 90 Q90 76 86 67 Q84 60 82 56" />
      {/* fingers */}
      <path d="M86 67 Q87 58 85 54" />
      <path d="M83 65 Q84 56 82 52" />
      <path d="M80 65 Q80 56 79 52" />
      <path d="M77 66 Q76 58 76 54" />
      {/* bride ring */}
      <circle cx="85" cy="54" r="3" />
      <circle cx="85" cy="54" r="1.5" fill="currentColor" fillOpacity="0.2" />
      {/* diamond sparkles */}
      <path d="M60 38 L60 42 M58 40 L62 40" strokeWidth="1.6" />
      <path d="M60 32 L57 38 L60 36 L63 38 Z" />
      {/* hearts */}
      <path d="M50 72 Q50 68 54 68 Q58 68 58 72 Q58 76 50 80 Q42 76 42 72 Q42 68 46 68 Q50 68 50 72Z" strokeWidth="1" />
      <path d="M70 72 Q70 68 74 68 Q78 68 78 72 Q78 76 70 80 Q62 76 62 72 Q62 68 66 68 Q70 68 70 72Z" strokeWidth="1" />
      {/* base line */}
      <path d="M20 92 Q60 88 100 92" strokeWidth="0.8" strokeDasharray="3 2" />
    </svg>
  );
}

/** HALDI — hands applying turmeric paste with floral pots */
export function HaldiIllustration() {
  return (
    <svg viewBox="0 0 120 110" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" style={{ width: "100%", height: "100%" }}>
      {/* large haldi pot centre */}
      <path d="M42 88 Q38 70 42 58 Q46 50 60 50 Q74 50 78 58 Q82 70 78 88 Z" />
      <ellipse cx="60" cy="88" rx="18" ry="5" />
      <ellipse cx="60" cy="50" rx="18" ry="5" />
      {/* turmeric paste inside */}
      <ellipse cx="60" cy="58" rx="12" ry="4" fill="currentColor" fillOpacity="0.12" />
      {/* pot rim decoration */}
      <path d="M42 58 Q60 62 78 58" strokeWidth="0.9" />
      <path d="M44 54 Q60 58 76 54" strokeWidth="0.9" />
      {/* left applying hand */}
      <path d="M24 72 Q30 68 36 72 Q38 76 36 80" />
      <path d="M28 70 Q32 65 36 68" />
      <path d="M32 69 Q34 63 37 66" />
      <path d="M35 70 Q37 64 39 67" />
      {/* turmeric drips from hand */}
      <path d="M34 80 Q35 86 33 90" strokeWidth="1" />
      <path d="M38 78 Q40 84 39 90" strokeWidth="1" />
      <circle cx="33" cy="91" r="2" fill="currentColor" fillOpacity="0.2" />
      <circle cx="39" cy="91" r="2" fill="currentColor" fillOpacity="0.2" />
      {/* right applying hand */}
      <path d="M96 72 Q90 68 84 72 Q82 76 84 80" />
      <path d="M92 70 Q88 65 84 68" />
      <path d="M88 69 Q86 63 83 66" />
      <path d="M85 70 Q83 64 81 67" />
      {/* small pots */}
      <path d="M14 82 Q12 72 14 66 Q16 62 22 62 Q28 62 30 66 Q32 72 30 82Z" />
      <ellipse cx="22" cy="82" rx="8" ry="2.5" />
      <ellipse cx="22" cy="62" rx="8" ry="2.5" />
      <path d="M90 82 Q88 72 90 66 Q92 62 98 62 Q104 62 106 66 Q108 72 106 82Z" />
      <ellipse cx="98" cy="82" rx="8" ry="2.5" />
      <ellipse cx="98" cy="62" rx="8" ry="2.5" />
      {/* marigold garland across top */}
      <path d="M10 42 Q30 34 60 32 Q90 34 110 42" strokeWidth="0.9" />
      <circle cx="10" cy="42" r="4" /><circle cx="30" cy="34" r="3.5" />
      <circle cx="60" cy="32" r="4" /><circle cx="90" cy="34" r="3.5" />
      <circle cx="110" cy="42" r="4" />
      {/* leaf drops */}
      <path d="M54 20 Q60 12 66 20 Q60 24 54 20Z" />
      <path d="M60 12 L60 20" strokeWidth="0.9" />
      {/* splash dots */}
      <circle cx="50" cy="45" r="1.5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="70" cy="45" r="1.5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="45" cy="48" r="1" fill="currentColor" fillOpacity="0.2" />
      <circle cx="75" cy="48" r="1" fill="currentColor" fillOpacity="0.2" />
    </svg>
  );
}

/** WEDDING CEREMONY — mandap with sacred fire, couple silhouettes, marigold arch */
export function WeddingCeremonyIllustration() {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" style={{ width: "100%", height: "100%" }}>
      {/* kalash finial */}
      <line x1="60" y1="4" x2="60" y2="10" />
      <circle cx="60" cy="13" r="4" />
      <path d="M56 17 Q60 20 64 17" />
      {/* dome arches */}
      <path d="M28 44 Q60 10 92 44" />
      <path d="M34 44 Q60 18 86 44" />
      <path d="M40 44 Q60 28 80 44" />
      {/* pillars */}
      <line x1="28" y1="44" x2="28" y2="96" />
      <line x1="92" y1="44" x2="92" y2="96" />
      <line x1="40" y1="44" x2="40" y2="96" />
      <line x1="80" y1="44" x2="80" y2="96" />
      {/* horizontal beams */}
      <line x1="28" y1="44" x2="92" y2="44" />
      <line x1="28" y1="96" x2="92" y2="96" />
      {/* inner arch */}
      <path d="M40 96 Q60 58 80 96" />
      {/* garlands */}
      <path d="M28 44 Q34 56 40 44" strokeWidth="1" />
      <path d="M40 44 Q50 58 60 44" strokeWidth="1" />
      <path d="M60 44 Q70 58 80 44" strokeWidth="1" />
      <path d="M80 44 Q86 56 92 44" strokeWidth="1" />
      {/* sacred fire (havan kund) */}
      <rect x="50" y="84" width="20" height="12" rx="1" />
      <path d="M54 84 Q56 76 60 72 Q62 76 60 80 Q63 74 66 72 Q66 78 63 82 Q67 76 70 74 Q68 82 64 84" strokeWidth="1.1" />
      {/* smoke wisps */}
      <path d="M57 72 Q55 64 58 58" strokeWidth="0.8" strokeDasharray="2 2" />
      <path d="M63 70 Q65 62 62 56" strokeWidth="0.8" strokeDasharray="2 2" />
      {/* bride silhouette */}
      <circle cx="45" cy="74" r="5" />
      <path d="M42 79 Q40 92 38 96 M48 79 Q50 92 52 96 M38 96 Q45 98 52 96" strokeWidth="1.2" />
      {/* saree drape */}
      <path d="M38 86 Q36 90 38 96" strokeWidth="0.9" />
      {/* groom silhouette */}
      <circle cx="75" cy="74" r="5" />
      <path d="M72 79 Q70 92 68 96 M78 79 Q80 92 82 96 M68 96 Q75 98 82 96" strokeWidth="1.2" />
      {/* marigold flowers on pillars */}
      <circle cx="28" cy="60" r="3.5" /><circle cx="92" cy="60" r="3.5" />
      <circle cx="28" cy="72" r="3" /><circle cx="92" cy="72" r="3" />
      {/* platform */}
      <rect x="22" y="96" width="76" height="6" rx="1" />
      <rect x="26" y="102" width="68" height="4" rx="1" />
      {/* stars/divine blessing */}
      <path d="M60 35 L61 38 L64 38 L62 40 L63 43 L60 41 L57 43 L58 40 L56 38 L59 38 Z" strokeWidth="0.9" />
    </svg>
  );
}
