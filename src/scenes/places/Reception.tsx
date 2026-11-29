/**
 * The Luxarna reception, drawn from the hotel's own photo: stone floor, warm ceiling light,
 * the colourful painting, the teal sofa with orange cushions, the dark slat wall with the
 * screen and two frames, and the wood-grain LUXARNA desk.
 *
 * Drawn in two layers so the receptionist can stand between them, behind the desk.
 */

const SLATS = Array.from({ length: 13 }, (_, i) => 412 + i * 16)

export function ReceptionBack() {
  return (
    <g aria-hidden>
      {/* Walls, ceiling light and floor */}
      <rect x="0" y="0" width="680" height="380" fill="#F2ECE4" />
      <rect x="0" y="0" width="680" height="34" fill="#EDE3D6" />
      <rect x="60" y="30" width="560" height="5" rx="2" fill="#F6D9A0" />
      <rect x="0" y="300" width="680" height="80" fill="#D8C6A6" />
      <g stroke="#C7B38F" strokeWidth="1">
        <line x1="0" y1="330" x2="680" y2="330" />
        <line x1="0" y1="358" x2="680" y2="358" />
        <line x1="120" y1="300" x2="90" y2="380" />
        <line x1="260" y1="300" x2="245" y2="380" />
        <line x1="400" y1="300" x2="405" y2="380" />
        <line x1="540" y1="300" x2="560" y2="380" />
      </g>

      {/* Painting */}
      <rect x="34" y="58" width="96" height="120" fill="#FFFFFF" stroke="#D9CFC2" strokeWidth="2" />
      <rect x="40" y="64" width="84" height="108" fill="#E9483B" />
      <rect x="40" y="64" width="40" height="50" fill="#F2C230" />
      <path d="M68 160 C60 130 76 110 82 96 C88 110 100 130 92 160 Z" fill="#2B3A6B" />
      <circle cx="104" cy="92" r="10" fill="#2E9BD6" />

      {/* Sofa */}
      <rect x="22" y="236" width="190" height="64" rx="12" fill="#1F7A86" />
      <rect x="22" y="214" width="190" height="40" rx="14" fill="#23899A" />
      <rect x="14" y="230" width="22" height="66" rx="10" fill="#1A6B76" />
      <rect x="198" y="230" width="22" height="66" rx="10" fill="#1A6B76" />
      <rect x="44" y="208" width="44" height="36" rx="8" fill="#E8692E" transform="rotate(-8 66 226)" />
      <rect x="148" y="208" width="44" height="36" rx="8" fill="#E8692E" transform="rotate(8 170 226)" />

      {/* Slat wall, frames and screen */}
      <rect x="398" y="48" width="220" height="252" fill="#4A2F22" />
      <g stroke="#38231A" strokeWidth="3">
        {SLATS.map((x) => (
          <line key={x} x1={x} y1="48" x2={x} y2="300" />
        ))}
      </g>
      <rect x="414" y="74" width="26" height="30" fill="#1C1C1C" stroke="#B89B6A" strokeWidth="2" />
      <rect x="414" y="110" width="26" height="30" fill="#1C1C1C" stroke="#B89B6A" strokeWidth="2" />
      <rect x="456" y="70" width="128" height="76" rx="3" fill="#151515" />
      <circle cx="500" cy="106" r="12" fill="#F3F0EA" />
      <circle cx="520" cy="100" r="10" fill="#E8E2D6" />
      <circle cx="538" cy="110" r="11" fill="#F6F2EC" />
      <circle cx="514" cy="118" r="8" fill="#6E8F4E" />
    </g>
  )
}

export function ReceptionDesk() {
  return (
    <g aria-hidden>
      <rect x="404" y="226" width="196" height="12" rx="3" fill="#EADCC6" />
      <rect x="410" y="238" width="184" height="96" fill="#C79E74" />
      <g stroke="#B88C62" strokeWidth="1.5" fill="none">
        <path d="M410 258 C460 252 520 264 594 256" />
        <path d="M410 290 C470 284 530 296 594 288" />
        <path d="M410 318 C470 312 520 324 594 316" />
      </g>
      <circle cx="502" cy="262" r="9" fill="none" stroke="#F7F2EA" strokeWidth="2" />
      <g fill="#F7F2EA">
        <rect x="499" y="258" width="2" height="8" />
        <rect x="503" y="258" width="2" height="8" />
        <rect x="498" y="261" width="8" height="2" />
      </g>
      <text
        x="502"
        y="292"
        textAnchor="middle"
        fill="#F7F2EA"
        fontSize="14"
        letterSpacing="3"
        fontFamily="Atkinson Hyperlegible, sans-serif"
      >
        LUXARNA
      </text>
    </g>
  )
}