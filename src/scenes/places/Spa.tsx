/**
 * A calm spa treatment room.
 */

export function SpaBack() {
  return (
    <g aria-hidden>
      {/* Background Walls and Floor */}
      <rect x="0" y="0" width="680" height="380" fill="#E8E2D9" /> {/* Soft warm greige wall */}
      <rect x="0" y="300" width="680" height="80" fill="#8C7A6B" /> {/* Dark wood floor */}

      {/* Warm Soft Accent Panel */}
      <rect x="180" y="20" width="320" height="280" fill="#D5CBBF" rx="20" />

      {/* Spa Treatment Couch */}
      <rect x="220" y="200" width="240" height="60" fill="#F4F1EA" rx="10" /> {/* Couch mattress */}
      <rect x="210" y="260" width="20" height="60" fill="#5D4037" /> {/* Leg left */}
      <rect x="450" y="260" width="20" height="60" fill="#5D4037" /> {/* Leg right */}
      {/* Folded Towel on Couch (in the gap between the two people) */}
      <rect x="352" y="205" width="40" height="15" fill="#FFFFFF" rx="4" />
      <rect x="357" y="208" width="30" height="10" fill="#EAEAEA" rx="3" />

      {/* Plants / Nature Touches */}
      <path d="M50 300 Q20 220 70 180 Q100 240 70 300 Z" fill="#4E6E58" /> {/* Bamboo/plant leaf 1 */}
      <path d="M90 300 Q120 210 130 160 Q150 230 110 300 Z" fill="#3B5442" /> {/* Leaf 2 */}
      <rect x="60" y="280" width="40" height="50" fill="#A89F91" rx="5" /> {/* Plant pot */}

      {/* Shelf of Spa Products & Candles */}
      <rect x="500" y="100" width="140" height="10" fill="#8C7A6B" />
      <circle cx="520" cy="90" r="8" fill="#D4A373" /> {/* Jar 1 */}
      <circle cx="540" cy="88" r="10" fill="#CCD5AE" /> {/* Jar 2 */}
      <rect x="560" y="70" width="15" height="30" fill="#E9EDC9" rx="2" /> {/* Bottle */}
      {/* Candles */}
      <rect x="600" y="80" width="12" height="20" fill="#FAEDCD" rx="2" />
      <circle cx="606" cy="75" r="3" fill="#E76F51" /> {/* Flame */}

      {/* Zen Stones */}
      <ellipse cx="340" cy="285" rx="25" ry="8" fill="#2B2D42" />
      <ellipse cx="340" cy="278" rx="18" ry="6" fill="#3D405B" />
      <ellipse cx="340" cy="273" rx="12" ry="4" fill="#8D99AE" />
    </g>
  )
}