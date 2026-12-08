// 운명의 책 표지. 두꺼운 가죽 양장에 황동 모서리·걸쇠·금박 문장을 얹은 오래된 마법서 모양

const LEATHER =
  'radial-gradient(ellipse at 38% 30%, #7a3f24 0%, #55281a 38%, #3a170e 70%, #220b06 100%)'

/** 가죽 결을 흉내 내는 노이즈 (SVG feTurbulence) */
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`,
)}")`

export function GrimoireCover({ hint }: { hint?: string }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-r-[10px] rounded-l-[4px]"
      style={{
        background: `${GRAIN}, ${LEATHER}`,
        backgroundBlendMode: 'multiply',
        boxShadow:
          'inset 0 0 0 2px #1a0804, inset 10px 0 18px rgba(0,0,0,0.65), inset -4px 0 10px rgba(0,0,0,0.5), inset 0 0 40px rgba(0,0,0,0.55)',
      }}
    >
      {/* 책등 쪽 접힘 홈 */}
      <div
        className="absolute inset-y-0 left-[5%] w-[3px]"
        style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.55), rgba(255,200,140,0.12))' }}
      />

      {/* 눌러 찍은(블라인드 툴링) 테두리와 금박 테두리 */}
      <div className="absolute inset-[9%] rounded-sm border-2 border-black/40 shadow-[0_1px_0_rgba(255,190,120,0.15)]" />
      <div className="absolute inset-[12%] rounded-sm border border-[#c9a24a]/70" />
      <div className="absolute inset-[13.5%] rounded-sm border border-dashed border-[#c9a24a]/35" />

      {/* 황동 모서리 장식 */}
      {(['tl', 'tr', 'bl', 'br'] as const).map((pos) => (
        <BrassCorner key={pos} pos={pos} />
      ))}

      {/* 가운데 금박 문장 */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <svg
          viewBox="0 0 120 120"
          className="w-[46%]"
          style={{ filter: 'drop-shadow(0 1px 0 rgba(0,0,0,0.8)) drop-shadow(0 0 6px rgba(230,180,80,0.35))' }}
          aria-hidden
        >
          <defs>
            <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f6dc8a" />
              <stop offset="0.45" stopColor="#c9962f" />
              <stop offset="0.7" stopColor="#f1d27a" />
              <stop offset="1" stopColor="#8a6418" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#foil)" strokeWidth="1.6">
            <circle cx="60" cy="60" r="54" />
            <circle cx="60" cy="60" r="47" strokeDasharray="1.5 3" />
            <path d="M60 14 L100 84 H20 Z" />
            <path d="M60 106 L20 36 H100 Z" opacity="0.55" />
            <path d="M36 62 Q60 38 84 62 Q60 86 36 62 Z" strokeWidth="2" />
          </g>
          <circle cx="60" cy="62" r="8" fill="url(#foil)" />
          <circle cx="60" cy="62" r="3" fill="#2a0f07" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2
            return (
              <circle
                key={i}
                cx={60 + Math.cos(a) * 51}
                cy={60 + Math.sin(a) * 51}
                r="1.6"
                fill="url(#foil)"
              />
            )
          })}
        </svg>
        <p
          className="mt-[7%] font-display text-[clamp(14px,4.4vw,26px)] font-bold tracking-[0.25em]"
          style={{
            color: '#e3be62',
            textShadow: '0 1px 0 #2a0f07, 0 -1px 0 rgba(255,230,160,0.25), 0 0 8px rgba(230,180,80,0.35)',
          }}
        >
          운명의 책
        </p>
        <p
          className="mt-1 font-display text-[clamp(8px,2vw,12px)] tracking-[0.45em]"
          style={{ color: '#c9a24a', textShadow: '0 1px 0 #2a0f07' }}
        >
          LIBER · FATI
        </p>
      </div>

      {/* 가죽 끈과 황동 걸쇠 */}
      <div
        className="absolute right-0 top-1/2 h-[13%] w-[17%] -translate-y-1/2 rounded-l-md"
        style={{
          background: 'linear-gradient(180deg, #4a2012, #2c0f07 60%, #3d190d)',
          boxShadow: '-3px 2px 6px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,180,120,0.15)',
        }}
      >
        <div
          className="absolute left-[14%] top-1/2 h-[64%] w-[42%] -translate-y-1/2 rounded-sm"
          style={{
            background: 'linear-gradient(135deg, #f2d27c, #a87a26 55%, #e6c066)',
            boxShadow: 'inset 0 0 0 1.5px #5c3f0c, 0 1px 3px rgba(0,0,0,0.7)',
          }}
        >
          <div className="absolute inset-[30%] rounded-full bg-[#3a2406]" />
        </div>
      </div>

      {hint && (
        <span
          className="absolute bottom-[16.5%] left-0 right-0 animate-pulse text-center text-[10px] tracking-widest"
          style={{ color: '#d9b45a' }}
        >
          {hint}
        </span>
      )}
    </div>
  )
}

function BrassCorner({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  const rot = { tl: 0, tr: 90, br: 180, bl: 270 }[pos]
  const place = {
    tl: 'left-0 top-0',
    tr: 'right-0 top-0',
    br: 'right-0 bottom-0',
    bl: 'left-0 bottom-0',
  }[pos]
  return (
    <svg
      viewBox="0 0 40 40"
      className={`absolute ${place} w-[17%]`}
      style={{ transform: `rotate(${rot}deg)`, filter: 'drop-shadow(1px 2px 2px rgba(0,0,0,0.7))' }}
      aria-hidden
    >
      <defs>
        <linearGradient id={`brass-${pos}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0cf78" />
          <stop offset="0.5" stopColor="#9c6f22" />
          <stop offset="1" stopColor="#d9b25a" />
        </linearGradient>
      </defs>
      <path d="M0 0 H40 Q30 6 26 14 Q18 18 14 26 Q6 30 0 40 Z" fill={`url(#brass-${pos})`} stroke="#4a3008" strokeWidth="1" />
      <circle cx="9" cy="9" r="2.4" fill="#5c3f0c" />
      <circle cx="9" cy="9" r="1.1" fill="#f0cf78" />
      <path d="M6 22 Q14 14 22 6" fill="none" stroke="#5c3f0c" strokeWidth="0.8" />
    </svg>
  )
}

/** 닫힌 책에서 표지 왼쪽에 보이는 둥근 책등 (가로 띠 장식) */
export function GrimoireSpine() {
  return (
    <div
      className="relative h-full w-full rounded-l-[10px]"
      style={{
        background: `${GRAIN}, linear-gradient(90deg, #1e0905 0%, #4e2416 45%, #3a170e 75%, #1a0804 100%)`,
        backgroundBlendMode: 'multiply',
        boxShadow: 'inset 0 0 0 1px #120503',
      }}
    >
      {[18, 32, 46, 60, 74].map((top) => (
        <div
          key={top}
          className="absolute left-0 right-0 h-[2.4%]"
          style={{
            top: `${top}%`,
            background: 'linear-gradient(180deg, #6b3420, #2a0f07)',
            boxShadow: '0 1px 0 rgba(255,190,120,0.18)',
          }}
        />
      ))}
    </div>
  )
}

/** 표지 안쪽 면지 (마블 종이) */
export function MarbledEndpaper() {
  return (
    <div
      className="h-full w-full rounded-l-[10px]"
      style={{
        background:
          'radial-gradient(circle at 20% 25%, #8c2f2a 0 12%, transparent 13%), radial-gradient(circle at 70% 40%, #2a3f6b 0 14%, transparent 15%), radial-gradient(circle at 40% 75%, #b8892b 0 9%, transparent 10%), radial-gradient(circle at 85% 85%, #6b1f1a 0 13%, transparent 14%), radial-gradient(circle at 10% 90%, #233257 0 11%, transparent 12%), linear-gradient(135deg, #4a1712, #1f2a4a)',
        boxShadow: 'inset 0 0 0 10px #3a170e, inset 0 0 30px rgba(0,0,0,0.6)',
      }}
    />
  )
}
