/**
 * A clean hotel bathroom.
 */

export function BathroomBack() {
  return (
    <g aria-hidden>
      {/* Tiled Walls and Floor */}
      <rect x="0" y="0" width="680" height="300" fill="#E6E0DA" /> {/* Beige wall */}
      {/* Wall tiles pattern */}
      {Array.from({ length: 15 }, (_, i) => (
        <line key={`v-${i}`} x1={i * 45} y1="0" x2={i * 45} y2="300" stroke="#D1C7BD" strokeWidth="1" />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <line key={`h-${i}`} x1="0" y1={i * 45} x2="680" y2={i * 45} stroke="#D1C7BD" strokeWidth="1" />
      ))}
      <rect x="0" y="300" width="680" height="80" fill="#BDB5AC" /> {/* Stone floor */}

      {/* Glass Shower (Left) */}
      <rect x="20" y="20" width="160" height="280" fill="#E0F2F1" fillOpacity="0.4" stroke="#80CBC4" strokeWidth="2" />
      <rect x="30" y="30" width="5" height="20" rx="2" fill="#CFD8DC" /> {/* Shower head */}
      <line x1="100" y1="20" x2="100" y2="300" stroke="#80CBC4" strokeWidth="2" /> {/* Door edge */}
      <rect x="110" y="140" width="5" height="40" rx="2" fill="#B0BEC5" /> {/* Door handle */}

      {/* White Sink and Stone Counter (Middle) */}
      <rect x="200" y="220" width="280" height="15" fill="#90A4AE" /> {/* Stone counter */}
      <rect x="240" y="200" width="200" height="25" rx="10" fill="#FFFFFF" /> {/* Sink */}
      <rect x="330" y="170" width="20" height="30" rx="3" fill="#CFD8DC" /> {/* Faucet */}
      <circle cx="340" cy="175" r="5" fill="#B0BEC5" /> {/* Faucet top */}

      {/* Mirror (Above Sink) */}
      <rect x="240" y="40" width="200" height="120" fill="#ECEFF1" stroke="#B0BEC5" strokeWidth="2" />
      <rect x="250" y="50" width="180" height="100" fill="#F5F5F5" /> {/* Mirror reflection */}

      {/* Toilet (Right) */}
      <rect x="520" y="200" width="80" height="40" rx="10" fill="#FFFFFF" /> {/* Tank */}
      <rect x="530" y="240" width="60" height="60" rx="20" fill="#FFFFFF" /> {/* Bowl */}
      <rect x="580" y="210" width="15" height="5" rx="2" fill="#CFD8DC" /> {/* Flush handle */}

      {/* Towel Rail with White Towels (Right Edge) */}
      <rect x="620" y="80" width="5" height="120" fill="#B0BEC5" /> {/* Rail */}
      <rect x="610" y="90" width="40" height="60" fill="#FFFFFF" rx="2" /> {/* Towel 1 */}
      <rect x="615" y="100" width="40" height="60" fill="#F9F9F9" rx="2" /> {/* Towel 2 */}
    </g>
  )
}
