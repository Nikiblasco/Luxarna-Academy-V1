/**
 * An outdoor hotel security gate at dusk.
 */

export function GateBack() {
  return (
    <g aria-hidden>
      {/* Dusk Sky Gradient */}
      <defs>
        <linearGradient id="duskSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2C1B4D" /> {/* Deep purple */}
          <stop offset="50%" stopColor="#6B3A5A" /> {/* Mauve */}
          <stop offset="100%" stopColor="#D97757" /> {/* Warm dusk orange */}
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="680" height="380" fill="url(#duskSky)" />

      {/* Perimeter Wall */}
      <rect x="0" y="200" width="680" height="180" fill="#8D7B68" />
      <rect x="0" y="190" width="680" height="10" fill="#A39382" /> {/* Wall top */}

      {/* Sliding Gate / Metal Bars */}
      <rect x="350" y="120" width="280" height="160" fill="#2F3E46" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={370 + i * 30} y="120" width="10" height="160" fill="#52796F" />
      ))}

      {/* Palms / Foliage */}
      <path d="M50 380 Q50 250 20 200 Q70 220 90 380 Z" fill="#2B3923" />
      <path d="M630 380 Q640 230 670 180 Q610 210 590 380 Z" fill="#2B3923" />

      {/* Lamp Post & Light */}
      <rect x="520" y="100" width="10" height="200" fill="#1F1F1F" />
      <path d="M505 90 L545 90 L525 70 Z" fill="#1F1F1F" />
      <circle cx="525" cy="105" r="8" fill="#F4D06F" /> {/* Lamp light */}
      {/* Light glow */}
      <circle cx="525" cy="105" r="40" fill="#F4D06F" fillOpacity="0.2" />
    </g>
  )
}

export function GateFront() {
  return (
    <g aria-hidden>
      {/* Guard Post Counter / Window Sill */}
      <rect x="0" y="230" width="280" height="140" fill="#4A3B32" /> {/* Lowered counter */}
      <rect x="0" y="220" width="280" height="15" fill="#C9A13B" /> {/* Gold trim counter top */}
      {/* Guard post window with clear face view */}
      <rect x="20" y="95" width="180" height="130" fill="#CFE3EE" fillOpacity="0.12" stroke="#8D7B68" strokeWidth="4" />
      {/* Light reflections in the top corner, clear of the officer's face */}
      <path d="M36 110 L66 110 M36 120 L54 120" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
      {/* Barrier Arm */}
      <rect x="260" y="220" width="200" height="12" fill="#E74C3C" rx="3" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={280 + i * 30} y="220" width="15" height="12" fill="#FFFFFF" />
      ))}
    </g>
  )
}