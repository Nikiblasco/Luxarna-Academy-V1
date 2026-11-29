/**
 * A Luxarna guest room, drawn from the hotel's own photos: the padded gold headboard
 * with dark wood slats either side, the white bed with its oxblood runner, the floating
 * white desk and mirror, the air conditioner and the dark door on the right.
 */

export function GuestRoomBack() {
  return (
    <g aria-hidden>
      {/* Walls and floor */}
      <rect x="0" y="0" width="680" height="380" fill="#F9F7F6" />
      <rect x="0" y="300" width="680" height="80" fill="#EAEAEA" />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`tile-${i}`} x1={i * 85} y1="300" x2={i * 85 - 30} y2="380" stroke="#DCDCDC" strokeWidth="1" />
      ))}
      <line x1="0" y1="336" x2="680" y2="336" stroke="#DCDCDC" strokeWidth="1" />

      {/* Recessed ceiling with a warm cove light */}
      <rect x="0" y="0" width="680" height="40" fill="#EDE3D6" />
      <rect x="40" y="30" width="600" height="5" rx="2" fill="#F6D9A0" />

      {/* Headboard: four large gold cushioned panels */}
      <rect x="170" y="40" width="340" height="215" fill="#C9A24A" rx="8" />
      {Array.from({ length: 4 }, (_, i) => (
        <g key={`panel-${i}`}>
          <rect x={182 + i * 84} y={52} width={72} height={191} rx="6" fill="#D4AE5A" />
          <rect x={187 + i * 84} y={57} width={62} height={181} rx="5" fill="#C9A24A" />
        </g>
      ))}

      {/* Dark wood slat panels either side of the headboard */}
      {[100, 520].map((left) => (
        <g key={`slats-${left}`}>
          <rect x={left} y="40" width="60" height="215" fill="#3B2B20" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={left + 5 + i * 10} y="40" width="4" height="215" fill="#2A1F17" />
          ))}
        </g>
      ))}

      {/* Floating white desk and mirror (left) */}
      <rect x="0" y="196" width="150" height="8" rx="2" fill="#FFFFFF" />
      <rect x="0" y="204" width="150" height="3" fill="#E2DEDB" />
      <rect x="40" y="60" width="80" height="118" fill="#F5F5F5" stroke="#C9C6C2" strokeWidth="3" />
      <rect x="47" y="67" width="26" height="104" fill="#FFFFFF" />

      {/* Air conditioner high on the right wall */}
      <rect x="542" y="58" width="100" height="42" rx="6" fill="#F2F1EF" stroke="#D8D5D1" strokeWidth="2" />
      {Array.from({ length: 5 }, (_, i) => (
        <line key={i} x1={552 + i * 16} y1="88" x2={552 + i * 16} y2="96" stroke="#D8D5D1" strokeWidth="1.5" />
      ))}

      {/* Dark wood door on the right edge, framing the doorway where the guest stands */}
      <rect x="600" y="30" width="80" height="290" fill="#5A4132" />
      <rect x="612" y="42" width="56" height="278" fill="#3B2B20" />
      <rect x="620" y="158" width="6" height="26" rx="3" fill="#8C6A1F" />

      {/* Bed: duvet seen slightly from the foot */}
      <path d="M206 218 L474 218 L492 292 L188 292 Z" fill="#FFFFFF" />
      <path d="M206 218 L474 218 L470 230 L210 230 Z" fill="#F2EFEC" />
      <path d="M212 232 C260 240 300 226 340 236 C380 246 420 228 468 234" fill="none" stroke="#E6E1DC" strokeWidth="2" />

      {/* Pillows against the headboard, oxblood cushions in front */}
      <rect x="218" y="212" width="88" height="40" rx="10" fill="#FFFFFF" />
      <rect x="374" y="212" width="88" height="40" rx="10" fill="#FFFFFF" />
      <rect x="234" y="238" width="46" height="46" rx="6" fill="#6E1B27" />
      <rect x="400" y="238" width="46" height="46" rx="6" fill="#6E1B27" />

      {/* Oxblood runner across the lower third, draped over the sides */}
      <path d="M192 268 L488 268 L492 292 L188 292 Z" fill="#6E1B27" />
      <rect x="184" y="270" width="10" height="34" rx="3" fill="#5C1520" />
      <rect x="486" y="270" width="10" height="34" rx="3" fill="#5C1520" />

      {/* Folded white towels on the runner */}
      <rect x="316" y="264" width="48" height="10" rx="3" fill="#FFFFFF" />
      <rect x="318" y="274" width="44" height="9" rx="3" fill="#F7F5F4" />
      <rect x="320" y="283" width="40" height="8" rx="3" fill="#FFFFFF" />

      {/* Gold/mustard bed base */}
      <rect x="204" y="292" width="272" height="34" rx="4" fill="#C9A24A" />
      <rect x="204" y="292" width="272" height="6" fill="#D9B45F" />
    </g>
  )
}

