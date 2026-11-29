/**
 * A professional hotel kitchen.
 */

export function KitchenBack() {
  return (
    <g aria-hidden>
      {/* Background: Walls and Floor */}
      <rect x="0" y="0" width="680" height="380" fill="#F0F0F0" />
      <rect x="0" y="300" width="680" height="80" fill="#BDBDBD" />

      {/* Extractor Hood */}
      <rect x="150" y="40" width="380" height="80" fill="#CFD8DC" rx="5" />
      <path d="M140 120 L160 120 L180 180 L120 180 Z" fill="#B0BEC5" />

      {/* Range with pots */}
      <rect x="180" y="200" width="320" height="50" fill="#424242" rx="2" />
      <circle cx="230" cy="225" r="25" fill="#546E7A" stroke="#263238" strokeWidth="4" />
      <circle cx="340" cy="225" r="30" fill="#455A64" stroke="#263238" strokeWidth="5" />
      <circle cx="450" cy="225" r="20" fill="#37474F" stroke="#263238" strokeWidth="3" />

      {/* Shelf of Containers */}
      <rect x="50" y="100" width="80" height="150" fill="#90A4AE" rx="5" />
      {Array.from({ length: 4 }, (_, i) => (
        <rect key={i} x="60" y={110 + i * 30} width="60" height="20" fill="#ECEFF1" rx="2" />
      ))}

      {/* Pass with order tickets */}
      <rect x="550" y="150" width="100" height="10" fill="#90A4AE" rx="2" />
      <rect x="560" y="160" width="30" height="40" fill="#FFF9C4" />
      <rect x="600" y="160" width="30" height="40" fill="#FFF9C4" />
    </g>
  )
}

export function KitchenFront() {
  return (
    <g aria-hidden>
      {/* Stainless steel kitchen counter top edge */}
      <rect x="0" y="240" width="520" height="10" fill="#757575" />
      {/* Stainless steel kitchen counter front */}
      <rect x="0" y="250" width="520" height="130" fill="#9E9E9E" />
      {/* Drawer details */}
      {Array.from({ length: 3 }, (_, i) => (
        <rect key={i} x={50 + i * 160} y="260" width="120" height="80" fill="#BDBDBD" rx="5" stroke="#9E9E9E" strokeWidth="2" />
      ))}
    </g>
  )
}
