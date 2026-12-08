'use client'

// 질문 입력창 위에 흔한 고민 템플릿을 말풍선처럼 띄우고, 누르면 입력값을 채워 주는 컴포넌트

import { motion } from 'framer-motion'
import { playSfx } from '@/lib/sound/sfx'

export interface QuestionTemplate {
  /** 말풍선에 보이는 짧은 문구 */
  label: string
  /** 눌렀을 때 입력창에 채울 문장 */
  text: string
}

export function QuestionBubbles({
  templates,
  value,
  onPick,
}: {
  templates: QuestionTemplate[]
  value: string
  onPick: (text: string) => void
}) {
  return (
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-4 px-2 pb-2">
      {templates.map((t, i) => {
        const active = value.trim() === t.text
        return (
          <motion.button
            key={t.label}
            type="button"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
            transition={{
              opacity: { delay: i * 0.05, duration: 0.3 },
              scale: { delay: i * 0.05, duration: 0.3 },
              y: {
                delay: i * 0.05,
                duration: 3 + (i % 3) * 0.6,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              playSfx('hover', { volume: 0.2 })
              onPick(t.text)
            }}
            className={`relative rounded-2xl border px-4 py-2 text-sm transition ${
              active
                ? 'border-gold bg-gold/20 text-gold'
                : 'border-lavender/40 bg-mystic/40 text-moonlight/85 hover:border-lavender hover:text-moonlight'
            }`}
          >
            {t.label}
            {/* 말풍선 꼬리 */}
            <span
              aria-hidden
              className={`absolute -bottom-[6px] h-3 w-3 rotate-45 border-b border-r ${
                i % 2 ? 'right-5' : 'left-5'
              } ${
                active
                  ? 'border-gold bg-[#2b2547]'
                  : 'border-lavender/40 bg-[#211a4a]'
              }`}
            />
          </motion.button>
        )
      })}
    </div>
  )
}

/** 타로 직접 입력용 — 기간이 드러나게 써서 세 시기 라벨이 자연스럽게 정해지도록 한다 */
export const TAROT_TEMPLATES: QuestionTemplate[] = [
  { label: '오늘 왠지 심란해요', text: '오늘 왠지 마음이 심란해요. 어떻게 보내면 좋을까요?' },
  { label: '금전운 알고 싶어요', text: '이번 달 금전운은 어떨까요?' },
  { label: '조심해야 할 것은?', text: '이번 주에 조심해야 할 것은 무엇일까요?' },
  { label: '연애운이 궁금해요', text: '올해 연애운은 어떻게 흘러갈까요?' },
  { label: '그 사람 마음은?', text: '요즘 신경 쓰이는 그 사람은 나를 어떻게 생각할까요?' },
  { label: '이직·진로 고민', text: '올해 이직이나 진로를 바꿔도 괜찮을까요?' },
  { label: '시험·공부 잘 될까', text: '이번 달 시험 준비, 잘 될까요?' },
  { label: '가족과의 관계', text: '요즘 가족과의 관계는 어떻게 풀어 가면 좋을까요?' },
  { label: '친구·인간관계', text: '이번 달 친구·주변 사람들과의 관계는 어떨까요?' },
  { label: '건강운 괜찮을까', text: '올해 건강운은 어떨까요? 무엇을 챙기면 좋을까요?' },
  { label: '새로 시작해도 될까', text: '새로운 일을 이번 달에 시작해도 괜찮을까요?' },
  { label: '이사·큰 결정', text: '올해 이사나 큰 결정을 내려도 괜찮을까요?' },
]

/** 운명의 책용 — 예/아니오로 답하기 좋은 짧은 질문 */
export const BOOK_TEMPLATES: QuestionTemplate[] = [
  { label: '마음이 심란해요', text: '심란한 이 마음, 어떻게 하면 좋을까?' },
  { label: '지금 시작해도 될까', text: '지금 시작해도 될까?' },
  { label: '기다려야 할까', text: '조금 더 기다려야 할까?' },
  { label: '연락해 볼까', text: '그 사람에게 먼저 연락해 볼까?' },
  { label: '돈 써도 될까', text: '이번에 돈을 써도 괜찮을까?' },
  { label: '오늘 조심할 것은', text: '오늘 조심해야 할 것은 무엇일까?' },
  { label: '이 선택이 맞을까', text: '지금 내 선택이 맞을까?' },
  { label: '그만둬도 될까', text: '이제 그만둬도 괜찮을까?' },
  { label: '고백해도 될까', text: '마음을 고백해도 될까?' },
  { label: '오늘 운은 어떨까', text: '오늘 하루 운은 어떨까?' },
]
