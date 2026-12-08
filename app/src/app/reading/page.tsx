'use client'

// 타로 시작 화면. 1장·3장·5장을 먼저 고르고, 상담내용(직접 입력 / 오늘의 운세)을 정한다

import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import {
  QUESTION_EXAMPLES,
  QUESTION_MAX_LENGTH,
  TODAY_CATEGORY,
  customCategory,
} from '@/lib/tarot/categories'
import { SPREADS } from '@/lib/tarot/spreads'
import { useReading } from '@/store/reading'
import { playSfx } from '@/lib/sound/sfx'
import type { Category } from '@/lib/tarot/types'

type Step = 'spread' | 'topic'

export default function ReadingEntryPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('spread')
  const [question, setQuestion] = useState('')
  const [writing, setWriting] = useState(false)
  const setCategory = useReading((s) => s.setCategory)
  const setSpread = useReading((s) => s.setSpread)
  const initDeck = useReading((s) => s.initDeck)
  const selectedSpread = useReading((s) => s.spread)

  const handleSpread = (idx: number) => {
    playSfx('select', { volume: 0.4 })
    setSpread(SPREADS[idx])
    setStep('topic')
  }

  const start = (category: Category) => {
    playSfx('select', { volume: 0.4 })
    setCategory(category)
    initDeck()
    router.push('/reading/shuffle')
  }

  const trimmed = question.trim()

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="absolute top-6 left-6">
        {step === 'topic' ? (
          <button
            onClick={() => {
              playSfx('click', { volume: 0.3 })
              setWriting(false)
              setStep('spread')
            }}
            className="text-sm text-moonlight/60 hover:text-gold"
          >
            ← 카드 수 다시 고르기
          </button>
        ) : (
          <a href="/" className="text-sm text-moonlight/60 hover:text-gold">
            ← 처음으로
          </a>
        )}
      </div>

      <AnimatePresence mode="wait">
        {step === 'spread' && (
          <motion.section
            key="spread"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-4xl"
          >
            <h1 className="text-center font-display text-3xl text-gold text-glow-gold md:text-4xl">
              몇 장의 카드를 펼칠까요?
            </h1>
            <p className="mt-3 text-center text-moonlight/70">
              알고 싶은 깊이에 맞춰 골라 주세요.
            </p>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {SPREADS.map((sp, idx) => (
                <motion.button
                  key={sp.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSpread(idx)}
                  onMouseEnter={() => playSfx('hover', { volume: 0.15 })}
                  className="group flex flex-col items-start gap-3 rounded-2xl border border-gold/30 bg-mystic/20 p-6 text-left backdrop-blur-sm transition hover:border-gold/80 hover:bg-mystic/40"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-4xl text-gold">
                      {sp.cardCount}
                    </span>
                    <span className="text-sm text-moonlight/60">장</span>
                  </div>
                  <p className="font-display text-lg text-moonlight">
                    {sp.name}
                  </p>
                  <p className="text-xs leading-relaxed text-moonlight/60">
                    {sp.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {sp.positions.map((p, i) => (
                      <span
                        key={i}
                        className="rounded-full border border-gold/30 px-2 py-0.5 text-[10px] text-lavender"
                      >
                        {p.kind === 'period' ? `시기 ${i + 1}` : p.name}
                      </span>
                    ))}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.section>
        )}

        {step === 'topic' && (
          <motion.section
            key="topic"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-3xl"
          >
            <h1 className="text-center font-display text-3xl text-gold text-glow-gold md:text-4xl">
              무엇을 물어볼까요?
            </h1>
            {selectedSpread && (
              <p className="mt-3 text-center text-moonlight/70">
                <span className="text-lavender">{selectedSpread.name}</span>
                으로 카드를 펼칩니다.
              </p>
            )}

            {!writing ? (
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                <TopicButton
                  emoji="✍️"
                  title="직접 입력"
                  desc="궁금한 일을 내 말로 적어 물어봅니다"
                  delay={0}
                  onClick={() => {
                    playSfx('click', { volume: 0.3 })
                    setWriting(true)
                  }}
                />
                <TopicButton
                  emoji={TODAY_CATEGORY.emoji}
                  title={TODAY_CATEGORY.label}
                  desc="오늘 하루의 흐름을 카드에게 묻습니다"
                  delay={0.1}
                  onClick={() => start(TODAY_CATEGORY)}
                />
              </div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={(e) => {
                  e.preventDefault()
                  if (trimmed) start(customCategory(trimmed))
                }}
                className="mt-10 flex flex-col gap-4"
              >
                <textarea
                  autoFocus
                  value={question}
                  maxLength={QUESTION_MAX_LENGTH}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="예) 이번 달 이사 준비, 순조롭게 흘러갈까요?"
                  rows={3}
                  className="w-full resize-none rounded-2xl border border-gold/40 bg-navy/60 p-5 text-base leading-relaxed text-moonlight placeholder:text-moonlight/30 focus:border-gold focus:outline-none"
                />
                <div className="flex items-center justify-between text-xs text-moonlight/40">
                  <span>‘오늘’, ‘이번 주’, ‘올해’처럼 기간을 넣으면 시기가 그에 맞게 나뉩니다.</span>
                  <span>
                    {question.length}/{QUESTION_MAX_LENGTH}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUESTION_EXAMPLES.map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => setQuestion(ex)}
                      className="rounded-full border border-lavender/30 px-3 py-1 text-xs text-lavender transition hover:border-lavender hover:text-moonlight"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
                <div className="mt-4 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setWriting(false)}
                    className="rounded-full border border-moonlight/30 px-6 py-3 font-display text-sm tracking-widest text-moonlight/70 transition hover:text-moonlight"
                  >
                    돌아가기
                  </button>
                  <button
                    type="submit"
                    disabled={!trimmed}
                    className="rounded-full border border-gold bg-gold/10 px-8 py-3 font-display text-sm tracking-widest text-gold transition hover:bg-gold/20 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    카드 섞기
                  </button>
                </div>
              </motion.form>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  )
}

function TopicButton(props: {
  emoji: string
  title: string
  desc: string
  delay: number
  onClick: () => void
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: props.delay, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={props.onClick}
      onMouseEnter={() => playSfx('hover', { volume: 0.15 })}
      className="flex flex-col items-center gap-3 rounded-2xl border border-gold/30 bg-mystic/20 p-8 backdrop-blur-sm transition hover:border-gold/80 hover:bg-mystic/40"
    >
      <span className="text-5xl">{props.emoji}</span>
      <span className="font-display text-xl tracking-wide text-gold">
        {props.title}
      </span>
      <span className="text-sm text-moonlight/60">{props.desc}</span>
    </motion.button>
  )
}
