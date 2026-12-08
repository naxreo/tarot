'use client'

// 운명의 책 화면. 질문을 떠올리고 → 마법서 표지를 열고 → 부채꼴로 선 책장을 커서로 촤라락 넘기다 → 고른 쪽의 그림과 문구를 받는다

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { TOTAL_PAGES, entryForPage } from '@/lib/book/pages'
import { BookIllustration } from '@/components/book/BookIllustration'
import {
  GrimoireCover,
  GrimoireSpine,
  MarbledEndpaper,
} from '@/components/book/GrimoireCover'
import { playSfx } from '@/lib/sound/sfx'
import { BOOK_TEMPLATES, QuestionBubbles } from '@/components/QuestionBubbles'

type Stage = 'ask' | 'closed' | 'choose' | 'settle' | 'open'

/** 화면에 그리는 낱장 수 (실제 쪽수 TOTAL_PAGES 와 별개로 시각용) */
const LEAVES = 36
const COVER_FLIP = 1.1
const PAPER = '#f3e6c4'

/** 경계(split) 왼쪽 책장은 왼쪽으로, 오른쪽 책장은 오른쪽으로 눕고, 경계 근처는 화면 앞쪽으로 선다 */
function leafAngle(i: number, split: number, stage: Stage, selected: number) {
  if (stage === 'ask' || stage === 'closed') return 0
  if (stage === 'settle' || stage === 'open') return i < selected ? -179.4 : -0.6
  if (i < split) {
    const t = split <= 0 ? 0 : i / split
    return -176 + t * 64
  }
  const t = (i - split) / Math.max(1, LEAVES - split)
  return -68 + t * 64
}

export default function BookOfFatePage() {
  const [stage, setStage] = useState<Stage>('ask')
  const [question, setQuestion] = useState('')
  const [frac, setFrac] = useState(0.5)
  const [interactive, setInteractive] = useState(false)
  const [cascade, setCascade] = useState(false)
  const pageW = usePageWidth()
  const pageH = Math.round(pageW * 1.42)
  const leafW = Math.round(pageW * 0.95)
  const leafH = Math.round(pageH * 0.94)
  const leafTop = Math.round((pageH - leafH) / 2)

  const lastIdx = useRef(-1)
  const lastSound = useRef(0)
  const pressing = useRef(false)

  const page = 1 + Math.round(frac * (TOTAL_PAGES - 1))
  const split = frac * LEAVES
  const selectedLeaf = Math.round(split)
  const entry = entryForPage(page)
  const coverOpen = stage !== 'ask' && stage !== 'closed'

  const openCover = () => {
    if (stage !== 'closed') return
    playSfx('bookOpen', { volume: 0.55 })
    setFrac(0.5)
    setCascade(true)
    setStage('choose')
  }

  // 표지가 다 열린 뒤에야 책장을 넘길 수 있게 한다
  useEffect(() => {
    if (stage !== 'choose') return
    const t1 = setTimeout(() => setInteractive(true), COVER_FLIP * 1000)
    const t2 = setTimeout(() => setCascade(false), COVER_FLIP * 1000 + 600)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      setInteractive(false)
    }
  }, [stage])

  useEffect(() => {
    if (stage !== 'settle') return
    const t = setTimeout(() => {
      setStage('open')
      playSfx('chime', { volume: 0.4 })
    }, 900)
    return () => clearTimeout(t)
  }, [stage])

  const trackPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
    setFrac(f)
    // 경계를 지나는 책장마다 넘김 소리. 빠르게 움직이면 촤라락 이어진다
    const idx = Math.round(f * LEAVES)
    if (idx !== lastIdx.current) {
      lastIdx.current = idx
      const now = performance.now()
      if (now - lastSound.current > 45) {
        lastSound.current = now
        playSfx('page', { volume: 0.16 })
      }
    }
  }

  const choose = () => {
    if (stage !== 'choose' || !interactive) return
    playSfx('bookOpen', { volume: 0.5 })
    setStage('settle')
  }

  const askAgain = () => {
    playSfx('click', { volume: 0.3 })
    setStage('ask')
    setQuestion('')
  }

  const bookRotateX =
    stage === 'choose' ? 38 : stage === 'closed' ? 8 : 0

  return (
    <main className="relative flex min-h-screen flex-col items-center px-4 pb-16 pt-20">
      <div className="absolute top-6 left-6">
        <Link href="/" className="text-sm text-moonlight/60 hover:text-gold">
          ← 처음으로
        </Link>
      </div>

      <p className="font-script text-3xl text-lavender text-glow-soft">
        The Book of Fate
      </p>
      <h1 className="mt-1 font-display text-3xl tracking-wider text-gold text-glow-gold md:text-4xl">
        운명의 책
      </h1>

      <AnimatePresence mode="wait">
        {stage === 'ask' && (
          <motion.section
            key="ask"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mt-10 flex w-full max-w-2xl flex-col items-center gap-6 text-center"
          >
            <p className="leading-relaxed text-moonlight/80">
              눈을 감고 궁금한 일을 하나 떠올려 보세요.
              <br />
              <span className="text-moonlight/60">
                ‘해도 될까?’, ‘기다려야 할까?’처럼 짧은 질문일수록 좋습니다.
              </span>
            </p>
            <QuestionBubbles
              templates={BOOK_TEMPLATES}
              value={question}
              onPick={setQuestion}
            />
            <input
              value={question}
              maxLength={80}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="(선택) 질문을 적어 두어도 좋아요"
              className="w-full rounded-full border border-gold/40 bg-navy/60 px-6 py-3 text-center text-moonlight placeholder:text-moonlight/30 focus:border-gold focus:outline-none"
            />
            <button
              onClick={() => {
                playSfx('select', { volume: 0.4 })
                setStage('closed')
              }}
              className="rounded-full border border-gold bg-gold/10 px-10 py-4 font-display tracking-widest text-gold transition hover:scale-105 hover:bg-gold/20"
            >
              책을 손에 쥐기
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      {stage !== 'ask' && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-6 flex w-full flex-col items-center"
        >
          {question.trim() && (
            <p className="mb-3 max-w-xl text-center text-sm text-lavender">
              “{question.trim()}”
            </p>
          )}

          <p className="mb-10 min-h-6 text-center text-sm text-moonlight/70">
            {stage === 'closed' && '표지를 눌러 마법서를 열어 보세요'}
            {stage === 'choose' &&
              '책장 위에서 손을 좌우로 움직여 넘겨 보고, 마음이 멈추는 곳을 누르세요'}
            {stage === 'settle' && `${page}쪽을 펼칩니다…`}
            {stage === 'open' && `${page}쪽이 당신에게 건네는 말`}
          </p>

          {/* 책 */}
          <motion.div
            className="relative select-none"
            style={{
              width: pageW * 2,
              height: pageH,
              perspective: 1500,
              perspectiveOrigin: '50% 20%',
            }}
            initial={false}
            animate={{ marginTop: stage === 'choose' ? Math.round(pageH * 0.42) : 0 }}
            transition={{ duration: COVER_FLIP, ease: 'easeInOut' }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ transformStyle: 'preserve-3d' }}
              initial={false}
              animate={{ x: coverOpen ? 0 : -pageW / 2, rotateX: bookRotateX }}
              transition={{ duration: COVER_FLIP, ease: 'easeInOut' }}
            >
              {/* 뒤표지 (오른쪽 바닥) */}
              <div
                className="absolute top-0 rounded-r-[10px]"
                style={{
                  left: pageW,
                  width: pageW,
                  height: pageH,
                  transform: 'translateZ(-7px)',
                  background:
                    'linear-gradient(135deg, #4e2416, #2a0f07)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                }}
              />

              {/* 닫힌 상태에서 보이는 책장 덩어리 두께 */}
              <motion.div
                className="absolute rounded-r-md"
                style={{
                  left: pageW,
                  top: leafTop,
                  width: leafW + 6,
                  height: leafH + 4,
                  transform: 'translateZ(-3px)',
                  background:
                    'repeating-linear-gradient(90deg, #efe0b8 0 1px, #d2bd8c 1px 2px)',
                }}
                animate={{ opacity: coverOpen ? 0 : 1 }}
              />

              {/* 낱장들 */}
              {Array.from({ length: LEAVES }).map((_, i) => {
                const angle = leafAngle(i, split, stage, selectedLeaf)
                const shade = 0.7 + 0.3 * Math.abs(Math.cos((angle * Math.PI) / 180))
                return (
                  <motion.div
                    key={i}
                    className="absolute rounded-r-sm"
                    style={{
                      left: pageW,
                      top: leafTop,
                      width: leafW,
                      height: leafH,
                      transformOrigin: 'left center',
                      background: `linear-gradient(90deg, rgba(120,90,40,0.35) 0%, transparent 12%), ${PAPER}`,
                      filter: `brightness(${shade.toFixed(3)})`,
                      borderRight: '1px solid #d6c294',
                      transition: 'filter 0.2s',
                    }}
                    initial={false}
                    animate={{ rotateY: angle }}
                    transition={
                      cascade
                        ? { delay: 0.45 + (LEAVES - i) * 0.018, type: 'spring', stiffness: 140, damping: 20 }
                        : { type: 'spring', stiffness: 320, damping: 26, mass: 0.6 }
                    }
                  />
                )
              })}

              {/* 펼친 뒤 보이는 두 쪽: 왼쪽 그림, 오른쪽 문구 */}
              <motion.div
                className="pointer-events-none absolute overflow-hidden rounded-l-sm"
                style={{
                  left: pageW - leafW,
                  top: leafTop,
                  width: leafW,
                  height: leafH,
                  transform: 'translateZ(3px)',
                  background: `linear-gradient(270deg, rgba(120,90,40,0.35) 0%, transparent 12%), ${PAPER}`,
                }}
                initial={false}
                animate={{ opacity: stage === 'open' ? 1 : 0 }}
                transition={{ duration: 0.7 }}
              >
                <div className="flex h-full w-full items-center justify-center p-[6%]">
                  <BookIllustration symbol={entry.symbol} />
                </div>
              </motion.div>
              <motion.div
                className="pointer-events-none absolute overflow-hidden rounded-r-sm"
                style={{
                  left: pageW,
                  top: leafTop,
                  width: leafW,
                  height: leafH,
                  transform: 'translateZ(3px)',
                  background: `linear-gradient(90deg, rgba(120,90,40,0.35) 0%, transparent 12%), ${PAPER}`,
                }}
                initial={false}
                animate={{ opacity: stage === 'open' ? 1 : 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <ContentPage answer={entry.answer} note={entry.note} page={page} pageW={leafW} />
              </motion.div>

              {/* 책등 (닫힌 상태에서만) */}
              <motion.div
                className="absolute top-0"
                style={{ left: pageW - 18, width: 22, height: pageH, transform: 'translateZ(4px)' }}
                animate={{ opacity: coverOpen ? 0 : 1 }}
                transition={{ duration: 0.3 }}
              >
                <GrimoireSpine />
              </motion.div>

              {/* 앞표지 */}
              <motion.div
                className="absolute top-0 cursor-pointer"
                style={{
                  left: pageW,
                  width: pageW,
                  height: pageH,
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                }}
                initial={false}
                animate={{ rotateY: coverOpen ? -180 : 0, z: coverOpen ? -6 : 7 }}
                transition={{ duration: COVER_FLIP, ease: 'easeInOut' }}
                onClick={openCover}
              >
                <Face side="front">
                  <GrimoireCover hint={stage === 'closed' ? '눌러서 열기' : undefined} />
                </Face>
                <Face side="back">
                  <MarbledEndpaper />
                </Face>
              </motion.div>
            </motion.div>

            {/* 책장 넘김 입력 영역 (3D 위에 겹친 투명 판) */}
            {stage === 'choose' && interactive && (
              <div
                className="absolute -inset-x-4 -top-24 bottom-0 z-50 cursor-grab active:cursor-grabbing"
                style={{ touchAction: 'none' }}
                onPointerMove={trackPointer}
                onPointerDown={(e) => {
                  pressing.current = true
                  e.currentTarget.setPointerCapture(e.pointerId)
                  trackPointer(e)
                }}
                onPointerUp={() => {
                  if (!pressing.current) return
                  pressing.current = false
                  choose()
                }}
              >
                <div
                  className="pointer-events-none absolute top-0 -translate-x-1/2 rounded-full border border-gold/60 bg-navy/85 px-3 py-1 font-display text-base tabular-nums text-gold"
                  style={{ left: `${frac * 100}%` }}
                >
                  p. {page}
                </div>
              </div>
            )}
          </motion.div>

          {stage === 'closed' && (
            <button
              onClick={openCover}
              className="mt-12 rounded-full border border-gold/60 bg-gold/10 px-8 py-3 font-display text-sm tracking-widest text-gold transition hover:bg-gold/20"
            >
              표지 열기
            </button>
          )}

          {stage === 'open' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-12 flex flex-col items-center gap-6"
            >
              <p className="max-w-md text-center text-xs text-moonlight/50">
                책이 건넨 말은 정답이 아니라 마음을 비추는 거울입니다.
                <br />
                떠오르는 생각이 있다면 그것이 오늘의 진짜 답일지도 몰라요.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={askAgain}
                  className="rounded-full border border-gold/60 bg-gold/10 px-6 py-3 font-display text-sm tracking-widest text-gold transition hover:bg-gold/20"
                >
                  다른 질문하기
                </button>
                <Link
                  href="/reading"
                  onClick={() => playSfx('click', { volume: 0.3 })}
                  className="rounded-full border border-moonlight/30 px-6 py-3 font-display text-sm tracking-widest text-moonlight/80 transition hover:text-moonlight"
                >
                  타로 보러 가기
                </Link>
              </div>
            </motion.div>
          )}
        </motion.section>
      )}
    </main>
  )
}

function usePageWidth() {
  const [w, setW] = useState(280)
  useEffect(() => {
    const calc = () =>
      setW(Math.round(Math.min(300, (window.innerWidth - 40) / 2)))
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])
  return w
}

function Face({
  side,
  children,
}: {
  side: 'front' | 'back'
  children: React.ReactNode
}) {
  return (
    <div
      className="absolute inset-0"
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: side === 'back' ? 'rotateY(180deg)' : undefined,
      }}
    >
      {children}
    </div>
  )
}

function ContentPage(props: {
  answer: string
  note: string
  page: number
  pageW: number
}) {
  const { answer, note, page, pageW } = props
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-[12%] text-center">
      <span className="text-[#b8892b]" style={{ fontSize: pageW * 0.06 }}>
        ✦
      </span>
      <p
        className="mt-[6%] break-keep font-display font-bold leading-snug text-[#4a2f12]"
        style={{ fontSize: Math.max(14, pageW * 0.085) }}
      >
        {answer}
      </p>
      <div className="my-[7%] h-px w-1/3 bg-[#b8892b]/60" />
      <p
        className="break-keep leading-relaxed text-[#5c4022]"
        style={{ fontSize: Math.max(10, pageW * 0.048) }}
      >
        {note}
      </p>
      <p
        className="absolute bottom-[5%] text-[#6b4a1f]/70"
        style={{ fontSize: Math.max(9, pageW * 0.036) }}
      >
        — {page} —
      </p>
    </div>
  )
}
