import type { ReactElement } from 'react'
import type { PropId } from './ids'

type Props = { id: PropId; x: number; y: number; scale?: number }

/** A small "problem" drawn into a scene for spot-the-problem exercises. Centred on x, y. */
export default function Prop({ id, x, y, scale = 1 }: Props) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden>
      {DRAWINGS[id]}
    </g>
  )
}

const DRAWINGS: Record<PropId, ReactElement> = {
  towel: (
    <g>
      <path
        d="M-34 6 Q-20 -10 0 -4 Q22 -14 34 2 Q26 16 4 12 Q-16 20 -34 6 Z"
        fill="#F4F4F2"
        stroke="#BDB6AA"
        strokeWidth="2"
      />
      <path d="M-18 2 Q-6 -4 6 2 M8 -2 Q18 -6 26 2" fill="none" stroke="#CFC9BF" strokeWidth="2" />
    </g>
  ),
  bottle: (
    <g>
      <rect x="-8" y="-26" width="16" height="36" rx="4" fill="#3E6B3A" />
      <rect x="-4" y="-38" width="8" height="14" fill="#3E6B3A" />
      <rect x="-5" y="-42" width="10" height="5" fill="#C9A13B" />
      <rect x="-8" y="-14" width="16" height="10" fill="#F1E3C6" />
    </g>
  ),
  stain: (
    <path
      d="M-26 0 C-28 -14 -8 -18 4 -12 C18 -18 30 -6 24 6 C30 16 8 20 -4 14 C-18 20 -30 12 -26 0 Z"
      fill="#8A6A4A"
      fillOpacity="0.4"
    />
  ),
  litter: (
    <g>
      <path d="M-16 -12 L2 -18 L16 -8 L18 8 L4 16 L-14 12 L-20 -2 Z" fill="#FFFFFF" stroke="#BDB6AA" strokeWidth="2" />
      <path d="M-10 -6 L4 0 L-2 8 M6 -10 L10 4" fill="none" stroke="#CFC9BF" strokeWidth="1.5" />
    </g>
  ),
  spill: (
    <g>
      <ellipse rx="34" ry="10" fill="#9CC3D9" fillOpacity="0.75" />
      <ellipse cx="-10" cy="-3" rx="8" ry="2.5" fill="#FFFFFF" fillOpacity="0.8" />
    </g>
  ),
  boxes: (
    <g>
      <rect x="-30" y="-30" width="60" height="30" fill="#C69C6D" stroke="#8E6A43" strokeWidth="2" />
      <rect x="-24" y="-58" width="48" height="28" fill="#D2AB7E" stroke="#8E6A43" strokeWidth="2" />
      <path d="M0 -30 V0 M0 -58 V-30" stroke="#E8D3B0" strokeWidth="4" />
    </g>
  ),
  hair: <path d="M-20 0 C-10 -10 -2 8 8 -4 S22 2 26 -6" fill="none" stroke="#1A1A1A" strokeWidth="1.6" />,
  meat: (
    <g>
      <path d="M-22 -8 C-10 -18 18 -14 24 -2 C26 10 8 14 -8 12 C-20 10 -26 2 -22 -8 Z" fill="#C2414B" />
      <path d="M-10 -4 C0 -8 10 -6 16 0" fill="none" stroke="#F2D6D0" strokeWidth="3" />
    </g>
  ),
  cup: (
    <g>
      <ellipse cy="8" rx="16" ry="4" fill="#FFFFFF" stroke="#CFC9BF" strokeWidth="1.5" />
      <path d="M-10 -8 H10 L8 6 H-8 Z" fill="#FFFFFF" stroke="#CFC9BF" strokeWidth="1.5" />
      <path d="M10 -4 C16 -4 16 3 9 3" fill="none" stroke="#CFC9BF" strokeWidth="2" />
      <ellipse cy="-8" rx="10" ry="2.5" fill="#6B4226" />
    </g>
  ),
  tissue: (
    <g>
      <path d="M-12 -6 L-2 -12 L10 -8 L13 4 L2 10 L-10 7 Z" fill="#FBFBFA" stroke="#D4D0CA" strokeWidth="1.5" />
      <path d="M-6 -2 L4 2 M0 -8 L2 4" fill="none" stroke="#DEDAD4" strokeWidth="1" />
    </g>
  ),
  sock: (
    <g>
      <path d="M-6 -14 H6 V2 C6 8 12 10 16 12 C18 16 14 18 8 16 C0 14 -6 10 -6 2 Z" fill="#4A4A4F" />
      <rect x="-6" y="-14" width="12" height="4" fill="#5E5E64" />
    </g>
  ),
  smudge: (
    <g opacity="0.4">
      <ellipse rx="10" ry="7" fill="#9AA3A8" />
      <path d="M-6 -2 C-2 -5 3 -5 6 -1 M-5 2 C-1 -1 3 -1 5 2" fill="none" stroke="#7D868B" strokeWidth="1" />
    </g>
  ),
}
