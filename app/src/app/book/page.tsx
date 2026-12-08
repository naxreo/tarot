'use client'

// 운명의 책 화면. 질문을 떠올리고 → 책 가장자리를 쓸어 넘기다 멈춘 페이지를 → 펼쳐 그림과 문구를 받는다

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { TOTAL_PAGES, entryForPage } from '@/lib/book/pages'
import { BookIllustration } from '@/components/book/BookIllustration'
import { playSfx } from '@/lib/sound/sfx'
import { BOOK_TEMPLATES, QuestionBubbles } from '@/components/QuestionBubbles'

type Stage = 'ask' | 'choose' | 'opening' | 'open'

/** 펼칠 때 넘어가는 낱장 수 (마지막 장의 뒷면이 그림 페이지) */
const LEAVES = 8
const COVER_FLIP = 1.0
const LEAF_START = 0.55
const LEAF_GAP = 0.13
const LEAF_FLIP = 0.55
const OPEN_DONE_MS =
  (LEAF_START + (LEAVES - 1) * LEAF_GAP + LEAF_FLIP + 0.15) * 1000

const PAPER = '#f3e6c4'
const PAPER_EDGE = '#dcc89a'

export default function BookOfFatePage() {
  const [stage, setStage] = useState<Stage>('ask')
  const [question, setQuestion] = useState('')
  const [page, setPage] = useState(1)
  const [riffling, setRiffling] = useState(false)
  const pageW = usePageWidth()
  const pageH = Math.round(pageW * 1.42)

  // 쓸어 넘기는 동안 페이지 번호가 빠르게 지나간다
  useEffect(() => {
    if (!riffling) return
    let tick = 0
    const id = setInterval(() => {
      setPage((p) => ((p + 3 + Math.floor(Math.random() * 15)) % TOTAL_PAGES) + 1)
      tick += 1
      if (tick % 4 === 0) playSfx('page', { volume: 0.18 })
    }, 55)
    return () => clearInterval(id)
  }, [riffling])

  const startRiffle = useCallback(() => {
    if (stage !== 'choose' || riffling) return
    setPage(1 + Math.floor(Math.random() * TOTAL_PAGES))
    setRiffling(true)
  }, [stage, riffling])

  const stopRiffle = useCallback(() => {
    if (!riffling) return
    setRiffling(false)
    playSfx('bookOpen', { volume: 0.5 })
    setStage('opening')
  }, [riffling])

  useEffect(() => {
    if (stage !== 'opening') return
    const timers = Array.from({ length: LEAVES }).map((_, i) =>
      setTimeout(
        () => playSfx('page', { volume: 0.25 }),
        (LEAF_START + i * LEAF_GAP) * 1000,
      ),
    )
    const done = setTimeout(() => {
      setStage('open')
      playSfx('chime', { volume: 0.4 })
    }, OPEN_DONE_MS)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(done)
    }
  }, [stage])

  // 손을 책 밖에서 떼도 멈추도록 창 전체에서 듣는다
  useEffect(() => {
    if (!riffling) return
    const up = () => stopRiffle()
    window.addEventListener('pointerup', up)
    return () => window.removeEventListener('pointerup', up)
  }, [riffling, stopRiffle])

  const entry = entryForPage(page)
  const opened = stage === 'opening' || stage === 'open'

  const askAgain = () => {
    playSfx('click', { volume: 0.3 })
    setStage('ask')
    setQuestion('')
  }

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
                setStage('choose')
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
            <p className="mb-4 max-w-xl text-center text-sm text-lavender">
              “{question.trim()}”
            </p>
          )}

          <p className="mb-6 h-6 text-center text-sm text-moonlight/70">
            {stage === 'choose' &&
              (riffling
                ? '마음이 멈추라고 하는 순간, 손을 떼세요'
                : '책을 누른 채로 가장자리를 쓸어 넘겨 보세요')}
            {stage === 'opening' && '책이 펼쳐지고 있습니다…'}
            {stage === 'open' && `${page}쪽이 당신에게 건네는 말`}
          </p>

          {/* 책 */}
          <div
            className="relative select-none"
            style={{ width: pageW * 2, height: pageH, touchAction: 'none' }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ perspective: 2200 }}
              initial={false}
              animate={{ x: opened ? 0 : -pageW / 2 }}
              transition={{ duration: COVER_FLIP, ease: 'easeInOut' }}
            >
              {/* 오른쪽 내용 페이지 (가장 아래) */}
              <div
                className="absolute top-0 overflow-hidden rounded-r-md"
                style={{
                  left: pageW,
                  width: pageW,
                  height: pageH,
                  background: `linear-gradient(90deg, #d9c59a 0%, ${PAPER} 8%, ${PAPER} 100%)`,
                  boxShadow: `2px 2px 0 ${PAPER_EDGE}, 4px 4px 0 #cdb787, 6px 6px 0 #bea877, 10px 14px 30px rgba(0,0,0,0.5)`,
                  zIndex: 1,
                }}
              >
                <ContentPage
                  visible={stage === 'open'}
                  answer={entry.answer}
                  note={entry.note}
                  page={page}
                  pageW={pageW}
                />
              </div>

              {/* 쓸어 넘길 때 들썩이는 낱장들 */}
              {stage === 'choose' &&
                Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={`riffle-${i}`}
                    className="absolute top-0 rounded-r-md"
                    style={{
                      left: pageW,
                      width: pageW,
                      height: pageH,
                      transformOrigin: 'left center',
                      background: PAPER,
                      borderRight: `1px solid ${PAPER_EDGE}`,
                      zIndex: 10 + i,
                    }}
                    animate={
                      riffling
                        ? { rotateY: [0, -14 - i * 3, 0] }
                        : { rotateY: 0 }
                    }
                    transition={
                      riffling
                        ? { duration: 0.22, repeat: Infinity, delay: i * 0.04 }
                        : { duration: 0.2 }
                    }
                  />
                ))}

              {/* 펼칠 때 넘어가는 낱장들. 마지막 장 뒷면이 그림 페이지 */}
              {opened &&
                Array.from({ length: LEAVES }).map((_, i) => {
                  const last = i === LEAVES - 1
                  const delay = LEAF_START + i * LEAF_GAP
                  return (
                    <motion.div
                      key={`leaf-${i}`}
                      className="absolute top-0"
                      style={{
                        left: pageW,
                        width: pageW,
                        height: pageH,
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                      }}
                      initial={{ rotateY: 0, zIndex: 40 - i }}
                      animate={{ rotateY: -180, zIndex: 60 + i }}
                      transition={{
                        rotateY: { duration: LEAF_FLIP, delay, ease: 'easeInOut' },
                        zIndex: { duration: 0, delay: delay + LEAF_FLIP / 2 },
                      }}
                    >
                      <Face side="front" className="rounded-r-md">
                        <BlankPage num={Math.max(1, page - (LEAVES - i) * 2)} align="right" />
                      </Face>
                      <Face side="back" className="rounded-l-md">
                        {last ? (
                          <div className="flex h-full w-full items-center justify-center p-[6%]">
                            <BookIllustration symbol={entry.symbol} />
                          </div>
                        ) : (
                          <BlankPage num={Math.max(1, page - (LEAVES - i) * 2 + 1)} align="left" />
                        )}
                      </Face>
                    </motion.div>
                  )
                })}

              {/* 표지 */}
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
                animate={
                  opened
                    ? { rotateY: -180, zIndex: 50 }
                    : riffling
                      ? { rotateY: -24, zIndex: 100 }
                      : { rotateY: 0, zIndex: 100 }
                }
                transition={
                  opened
                    ? {
                        rotateY: { duration: COVER_FLIP, ease: 'easeInOut' },
                        zIndex: { duration: 0, delay: COVER_FLIP / 2 },
                      }
                    : { duration: 0.25 }
                }
                onPointerDown={(e) => {
                  e.preventDefault()
                  startRiffle()
                }}
              >
                <Face side="front" className="rounded-r-lg">
                  <Cover hint={stage === 'choose' && !riffling} />
                </Face>
                <Face side="back" className="rounded-l-lg">
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 30%, #4a2f7a 0%, #2d1b69 45%, #1a1040 100%)',
                    }}
                  />
                </Face>
              </motion.div>
            </motion.div>

            {/* 쓸어 넘기는 중 페이지 번호 */}
            <AnimatePresence>
              {riffling && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute -top-2 left-1/2 z-[200] -translate-x-1/2 -translate-y-full rounded-full border border-gold/60 bg-navy/80 px-4 py-1 font-display text-lg tabular-nums text-gold"
                >
                  p. {page}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 터치·키보드용 대체 조작 */}
          {stage === 'choose' && (
            <button
              onPointerDown={(e) => {
                e.preventDefault()
                startRiffle()
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  if (riffling) stopRiffle()
                  else startRiffle()
                }
              }}
              className="mt-10 rounded-full border border-gold/60 bg-gold/10 px-8 py-3 font-display text-sm tracking-widest text-gold transition hover:bg-gold/20"
            >
              {riffling ? '손을 떼면 그 페이지가 펼쳐집니다' : '누르고 있는 동안 책장 넘기기'}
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
  className,
  children,
}: {
  side: 'front' | 'back'
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className ?? ''}`}
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: side === 'back' ? 'rotateY(180deg)' : undefined,
        background: PAPER,
        boxShadow: 'inset 0 0 30px rgba(120, 90, 40, 0.25)',
      }}
    >
      {children}
    </div>
  )
}

function BlankPage({ num, align }: { num: number; align: 'left' | 'right' }) {
  return (
    <div className="flex h-full w-full flex-col justify-between p-[10%]">
      <div className="space-y-2 opacity-25">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="h-[3px] rounded bg-[#6b4a1f]"
            style={{ width: `${70 + ((i * 37 + num) % 30)}%` }}
          />
        ))}
      </div>
      <p
        className="text-[10px] text-[#6b4a1f]/70"
        style={{ textAlign: align }}
      >
        {num}
      </p>
    </div>
  )
}

function Cover({ hint }: { hint: boolean }) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center"
      style={{
        background:
          'radial-gradient(circle at 40% 35%, #4a2f7a 0%, #2d1b69 50%, #160d38 100%)',
        boxShadow:
          'inset 6px 0 10px rgba(0,0,0,0.5), inset 0 0 0 6px #1a1040, 10px 14px 30px rgba(0,0,0,0.6)',
      }}
    >
      <div className="absolute inset-[7%] rounded border border-gold/70" />
      <div className="absolute inset-[9%] rounded border border-gold/30" />
      <svg viewBox="0 0 100 100" className="w-[42%] text-gold" aria-hidden>
        <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="50" cy="50" r="33" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
        <path d="M60 28 A24 24 0 1 0 60 72 A18 18 0 1 1 60 28 Z" fill="currentColor" />
        <path d="M68 44 l2 5 5 1 -5 2 -2 5 -2 -5 -5 -2 5 -1 Z" fill="currentColor" />
      </svg>
      <p className="mt-[8%] font-display text-[clamp(14px,4.5vw,26px)] tracking-[0.2em] text-gold text-glow-gold">
        운명의 책
      </p>
      <p className="mt-1 font-script text-[clamp(14px,4vw,24px)] text-lavender">
        Liber Fati
      </p>
      {hint && (
        <motion.span
          className="absolute bottom-[12%] text-[10px] tracking-widest text-gold/80"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          눌러서 넘기기
        </motion.span>
      )}
    </div>
  )
}

function ContentPage(props: {
  visible: boolean
  answer: string
  note: string
  page: number
  pageW: number
}) {
  const { visible, answer, note, page, pageW } = props
  return (
    <motion.div
      className="flex h-full w-full flex-col items-center justify-center px-[12%] text-center"
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.8 }}
    >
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
    </motion.div>
  )
}
