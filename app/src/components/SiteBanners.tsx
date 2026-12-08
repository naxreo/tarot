'use client'

// 사이트 맨 아래에 사내 서비스를 광고 배너처럼 보여 주는 영역 (/api/banners 설정을 따른다)

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { BannerId, BannersResponse } from '@/lib/banners'

const STYLE: Record<BannerId, { from: string; to: string; accent: string }> = {
  vulture: { from: '#0f3b3a', to: '#1b998b', accent: '#7fe3d4' },
  'laya-builder': { from: '#2d1b69', to: '#7b4fd1', accent: '#d7c4ff' },
  assa: { from: '#4a1f12', to: '#c2572b', accent: '#ffc9a8' },
  glamping: { from: '#1f3a1a', to: '#5f8f3a', accent: '#d6f0b0' },
  'infra-gpu': { from: '#10224a', to: '#2f6fd6', accent: '#b9d4ff' },
  kosb: { from: '#4a3a0c', to: '#c99a1e', accent: '#ffe9a8' },
}

export function SiteBanners() {
  const [data, setData] = useState<BannersResponse | null>(null)

  useEffect(() => {
    let alive = true
    fetch('/api/banners', { cache: 'no-store' })
      .then((r) => (r.ok ? (r.json() as Promise<BannersResponse>) : null))
      .then((d) => alive && setData(d))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  if (!data?.enabled || data.banners.length === 0) return null

  return (
    <footer className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 pt-8">
      <div className="mb-5 flex items-center gap-4 text-xs tracking-widest text-moonlight/40">
        <span className="h-px flex-1 bg-gold/15" />
        <span>✦ 함께 쓰면 좋은 사내 서비스 ✦</span>
        <span className="h-px flex-1 bg-gold/15" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.banners.map((b, i) => {
          const s = STYLE[b.id]
          const body = (
            <>
              <span className="absolute right-3 top-2 rounded border border-white/25 px-1.5 text-[9px] tracking-widest text-white/60">
                AD
              </span>
              <span
                className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl border border-white/20 bg-black/20"
                style={{ color: s.accent }}
              >
                <BannerIcon id={b.id} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg tracking-wide text-white">
                  {b.title}
                </span>
                <span className="mt-0.5 block break-keep text-xs leading-relaxed text-white/75">
                  {b.tagline}
                </span>
              </span>
              {b.url && (
                <span
                  className="flex-shrink-0 self-end rounded-full border px-2.5 py-1 text-[11px] transition group-hover:bg-white/15"
                  style={{ borderColor: s.accent, color: s.accent }}
                >
                  바로가기 ↗
                </span>
              )}
              {/* 지나가는 빛 */}
              <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/10 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
            </>
          )
          const className =
            'group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 p-4 pr-5 shadow-lg shadow-black/30'
          const style = { background: `linear-gradient(120deg, ${s.from}, ${s.to})` }
          return (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              whileHover={b.url ? { y: -3 } : undefined}
            >
              {b.url ? (
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                  style={style}
                >
                  {body}
                </a>
              ) : (
                <div className={className} style={style}>
                  {body}
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </footer>
  )
}

function BannerIcon({ id }: { id: BannerId }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  switch (id) {
    case 'vulture':
      return (
        <svg {...common}>
          <path d="M2 10c4-1 6 1 8 3 2-2 4-4 8-4l4-2-2 4c-2 4-6 7-10 7-3 0-6-3-8-8z" />
          <circle cx="17.5" cy="9.5" r="0.6" fill="currentColor" />
        </svg>
      )
    case 'laya-builder':
      return (
        <svg {...common}>
          <path d="M12 3l9 5-9 5-9-5 9-5z" />
          <path d="M3 13l9 5 9-5" />
          <path d="M3 17l9 5 9-5" opacity="0.6" />
        </svg>
      )
    case 'assa':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
        </svg>
      )
    case 'glamping':
      return (
        <svg {...common}>
          <path d="M3 20L12 4l9 16H3z" />
          <path d="M12 4v16M9 20l3-6 3 6" />
        </svg>
      )
    case 'infra-gpu':
      return (
        <svg {...common}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      )
    case 'kosb':
      return (
        <svg {...common}>
          <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" />
          <path d="M3 7l9 5 9-5M12 12v10" />
        </svg>
      )
  }
}
