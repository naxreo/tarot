// 운명의 책 왼쪽 페이지에 들어가는 상징 그림(SVG 선화)

import type { Symbol } from '@/lib/book/pages'

const INK = '#6b4a1f'
const GOLD = '#b8892b'

export function BookIllustration({ symbol }: { symbol: Symbol }) {
  return (
    <svg viewBox="0 0 200 240" className="h-full w-full" aria-hidden>
      {/* 장식 테두리 */}
      <rect x="10" y="10" width="180" height="220" rx="6" fill="none" stroke={GOLD} strokeWidth="1.5" />
      <rect x="16" y="16" width="168" height="208" rx="4" fill="none" stroke={GOLD} strokeWidth="0.6" strokeDasharray="2 3" />
      {[ [16, 16], [184, 16], [16, 224], [184, 224] ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 5} ${y} L${x} ${y - 5} L${x + 5} ${y} L${x} ${y + 5} Z`} fill={GOLD} />
      ))}
      <circle cx="100" cy="118" r="70" fill="none" stroke={GOLD} strokeWidth="0.6" opacity="0.6" />
      <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {SYMBOLS[symbol]}
      </g>
      {/* 흩뿌린 별 */}
      {[ [40, 44], [160, 52], [34, 196], [166, 190], [100, 34] ].map(([x, y]) => (
        <path key={`s${x}-${y}`} d={`M${x} ${y - 4} L${x + 1} ${y - 1} L${x + 4} ${y} L${x + 1} ${y + 1} L${x} ${y + 4} L${x - 1} ${y + 1} L${x - 4} ${y} L${x - 1} ${y - 1} Z`} fill={GOLD} />
      ))}
    </svg>
  )
}

const SYMBOLS: Record<Symbol, React.ReactNode> = {
  moon: (
    <>
      <path d="M120 70 A50 50 0 1 0 120 166 A38 38 0 1 1 120 70 Z" fill="#f0d9a0" />
      <circle cx="140" cy="88" r="2" fill={INK} />
      <circle cx="150" cy="120" r="1.5" fill={INK} />
    </>
  ),
  sun: (
    <>
      <circle cx="100" cy="118" r="28" fill="#f0d9a0" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2
        const r1 = 36
        const r2 = i % 2 ? 48 : 56
        return (
          <line key={i} x1={100 + Math.cos(a) * r1} y1={118 + Math.sin(a) * r1} x2={100 + Math.cos(a) * r2} y2={118 + Math.sin(a) * r2} />
        )
      })}
      <path d="M90 112 q3 -3 6 0 M104 112 q3 -3 6 0 M92 128 q8 6 16 0" />
    </>
  ),
  star: (
    <>
      <path d="M100 62 L113 104 L156 104 L121 129 L134 172 L100 146 L66 172 L79 129 L44 104 L87 104 Z" fill="#f0d9a0" />
      <circle cx="100" cy="118" r="8" />
    </>
  ),
  key: (
    <>
      <circle cx="100" cy="82" r="22" fill="#f0d9a0" />
      <circle cx="100" cy="82" r="8" />
      <line x1="100" y1="104" x2="100" y2="172" />
      <path d="M100 150 h16 M100 164 h12 M100 172 h18" />
    </>
  ),
  eye: (
    <>
      <path d="M44 118 Q100 62 156 118 Q100 174 44 118 Z" fill="#f0d9a0" />
      <circle cx="100" cy="118" r="18" />
      <circle cx="100" cy="118" r="7" fill={INK} />
      <path d="M100 70 v-12 M70 80 l-7 -9 M130 80 l7 -9" />
    </>
  ),
  door: (
    <>
      <path d="M68 176 V98 A32 32 0 0 1 132 98 V176 Z" fill="#f0d9a0" />
      <path d="M100 66 V176" />
      <circle cx="92" cy="124" r="2.5" fill={INK} />
      <circle cx="108" cy="124" r="2.5" fill={INK} />
      <path d="M56 176 H144" />
    </>
  ),
  tree: (
    <>
      <path d="M100 176 V118" />
      <path d="M100 140 L80 124 M100 130 L122 112" />
      <circle cx="100" cy="92" r="34" fill="#f0d9a0" />
      <path d="M84 176 Q100 168 116 176 M100 176 q-14 4 -24 2 M100 176 q14 4 24 2" />
    </>
  ),
  hourglass: (
    <>
      <path d="M70 66 H130 M70 170 H130" />
      <path d="M76 66 Q76 104 100 118 Q124 104 124 66 Z" fill="#f0d9a0" />
      <path d="M76 170 Q76 132 100 118 Q124 132 124 170 Z" />
      <path d="M88 170 Q100 150 112 170 Z" fill="#f0d9a0" />
      <line x1="100" y1="118" x2="100" y2="150" strokeDasharray="2 4" />
    </>
  ),
  bird: (
    <>
      <path d="M64 132 L42 120 L48 134 L40 148 L68 140" fill="#f0d9a0" />
      <path d="M64 132 C76 112 108 106 128 114 C136 104 150 104 156 112 L146 116 C150 132 134 146 112 148 C92 150 72 146 64 132 Z" fill="#f0d9a0" />
      <path d="M90 124 C94 96 118 78 144 72 C134 94 126 110 112 126 Z" fill="#f0d9a0" />
      <path d="M100 116 C108 104 118 96 128 90" />
      <circle cx="146" cy="111" r="2" fill={INK} />
      <path d="M156 112 L164 114 L156 117" />
    </>
  ),
  compass: (
    <>
      <circle cx="100" cy="118" r="44" fill="#f0d9a0" />
      <path d="M100 74 L110 118 L100 162 L90 118 Z" />
      <path d="M100 74 L110 118 L90 118 Z" fill={INK} />
      <path d="M56 118 H70 M130 118 H144" />
      <circle cx="100" cy="118" r="4" fill={GOLD} />
    </>
  ),
  wave: (
    <>
      <path d="M44 100 q14 -14 28 0 t28 0 t28 0 t28 0" />
      <path d="M44 122 q14 -14 28 0 t28 0 t28 0 t28 0" />
      <path d="M44 144 q14 -14 28 0 t28 0 t28 0 t28 0" />
      <circle cx="100" cy="72" r="12" fill="#f0d9a0" />
      <path d="M60 170 H140" strokeDasharray="4 5" />
    </>
  ),
  flame: (
    <>
      <path d="M100 62 C126 96 136 118 126 146 C118 168 82 168 74 146 C66 124 82 110 88 92 C94 110 104 112 100 62 Z" fill="#f0d9a0" />
      <path d="M100 118 C112 132 110 150 100 156 C90 150 88 134 100 118 Z" />
      <path d="M78 176 H122" />
    </>
  ),
  mountain: (
    <>
      <path d="M40 172 L86 92 L108 128 L126 104 L162 172 Z" fill="#f0d9a0" />
      <path d="M76 110 L86 92 L96 110 L90 104 Z" fill={INK} />
      <circle cx="140" cy="76" r="10" />
      <path d="M40 172 H162" />
    </>
  ),
  road: (
    <>
      <path d="M80 178 Q96 140 92 118 Q88 96 104 76 L112 76 Q100 98 106 118 Q112 142 124 178 Z" fill="#f0d9a0" />
      <path d="M102 170 v-8 M100 150 v-8 M98 130 v-6 M100 112 v-5 M104 96 v-4" />
      <path d="M48 178 H152" />
      <circle cx="108" cy="66" r="6" />
    </>
  ),
  candle: (
    <>
      <rect x="86" y="108" width="28" height="62" rx="3" fill="#f0d9a0" />
      <path d="M100 108 v-8" />
      <path d="M100 100 C110 88 104 74 100 66 C96 74 90 88 100 100 Z" fill={GOLD} />
      <path d="M72 176 H128 M78 170 H122" />
      <path d="M86 122 q6 6 0 14" />
    </>
  ),
  flower: (
    <>
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * 360
        return (
          <ellipse key={i} cx="100" cy="88" rx="10" ry="22" fill="#f0d9a0" transform={`rotate(${a} 100 110)`} />
        )
      })}
      <circle cx="100" cy="110" r="10" fill={GOLD} />
      <path d="M100 140 V178 M100 160 q-16 -12 -26 -4 M100 166 q14 -12 24 -6" />
    </>
  ),
}
