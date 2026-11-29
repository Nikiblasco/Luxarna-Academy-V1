/**
 * A hotel bar.
 */

export function BarBack() {
  return (
    <g aria-hidden>
      {/* Background Walls - lighter warm wall */}
      <rect x="0" y="0" width="680" height="380" fill="#F5E9DB" />

      {/* Back Shelves */}
      <rect x="80" y="40" width="520" height="240" fill="#E3D5C6" stroke="#C9A13B" strokeWidth="2" />
      {Array.from({ length: 3 }, (_, row) => (
        <g key={`row-${row}`}>
          <rect x="80" y={40 + row * 80 + 70} width="520" height="12" fill="#D4BEA3" />
          {/* Warm amber shelf lighting strip */}
          <rect x="80" y={40 + row * 80 + 64} width="520" height="8" fill="#C9A13B" fillOpacity="0.35" />
          {/* Bottles - clearly shaped, three colours */}
          {Array.from({ length: 10 }, (_, col) => (
            <g key={`bottle-${row}-${col}`}>
              {/* Bottle body */}
              <rect
                x={100 + col * 50}
                y={40 + row * 80 + 24}
                width="16"
                height="46"
                rx="2"
                fill={['#C9A13B', '#B08F38', '#8C6A1F'][col % 3]}
              />
              {/* Bottle neck */}
              <rect
                x={106 + col * 50}
                y={40 + row * 80 + 14}
                width="4"
                height="10"
                fill="#D4BEA3"
              />
              {/* Bottle cap */}
              <rect
                x={105 + col * 50}
                y={40 + row * 80 + 8}
                width="6"
                height="6"
                fill="#6E1B27"
              />
            </g>
          ))}
        </g>
      ))}

      {/* Bar stools, low so they never cover a face */}
      {Array.from({ length: 3 }, (_, i) => (
        <g key={`stool-${i}`}>
          <rect x={140 + i * 210} y="352" width="8" height="28" fill="#6D4C41" />
          <rect x={186 + i * 210} y="352" width="8" height="28" fill="#6D4C41" />
          <ellipse cx={167 + i * 210} cy="352" rx="34" ry="12" fill="#4E342E" />
        </g>
      ))}
    </g>
  )
}

export function BarFront() {
  return (
    <g aria-hidden>
      {/* Wooden Bar Counter - lighter wood top edge */}
      <rect x="150" y="225" width="380" height="14" rx="5" fill="#EADCC6" /> {/* lighter top edge */}
      <rect x="160" y="239" width="360" height="141" fill="#8D6E63" /> {/* Counter front darker wood */}

      {/* Wood grain details on counter front */}
      {Array.from({ length: 5 }, (_, i) => (
        <line
          key={`grain-${i}`}
          x1="170" y1={255 + i * 28}
          x2="510" y2={255 + i * 28}
          stroke="#5D4037"
          strokeWidth="1.5"
          strokeDasharray="40 10 60 5"
        />
      ))}

      {/* Two glasses on the counter, clear of the bartender */}
      <path d="M186 206 L206 206 L204 225 L188 225 Z" fill="#E0F7FA" fillOpacity="0.55" stroke="#B2EBF2" strokeWidth="1.5" />
      <circle cx="196" cy="204" r="8" fill="#B2EBF2" fillOpacity="0.45" />
      <path d="M480 206 L500 206 L498 225 L482 225 Z" fill="#E0F7FA" fillOpacity="0.55" stroke="#B2EBF2" strokeWidth="1.5" />
      <circle cx="490" cy="204" r="8" fill="#B2EBF2" fillOpacity="0.45" />
    </g>
  )
}
