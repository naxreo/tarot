// 1장·3장·5장 스프레드 정의와, 질문 상황에 맞는 세 시기 라벨 결정 로직
import type { Category, Spread, SpreadPosition } from './types'

const PERIODS: SpreadPosition[] = [
  { name: '초반', description: '흐름이 시작되는 시기', kind: 'period' },
  { name: '중반', description: '흐름이 무르익는 시기', kind: 'period' },
  { name: '후반', description: '흐름이 마무리되는 시기', kind: 'period' },
]

export const SPREADS: Spread[] = [
  {
    id: 'one',
    name: '한 장 — 종합',
    cardCount: 1,
    description: '지금의 흐름을 한 장으로 빠르게 훑어보고 싶을 때',
    positions: [
      { name: '종합', description: '지금 흐름을 한눈에 보는 메시지', kind: 'overall' },
    ],
  },
  {
    id: 'three',
    name: '세 장 — 시기별 흐름',
    cardCount: 3,
    description: '오전·오후·저녁, 전반기·중반기·후반기처럼 세 시기로 나눠 볼 때',
    positions: PERIODS,
  },
  {
    id: 'five',
    name: '다섯 장 — 흐름 + 행운·불운',
    cardCount: 5,
    description: '세 시기 흐름에 행운 포인트와 조심할 불운 포인트까지 볼 때',
    positions: [
      ...PERIODS,
      { name: '행운 포인트', description: '운을 끌어올려 줄 것', kind: 'lucky' },
      { name: '불운 포인트', description: '조심하면 좋을 것', kind: 'unlucky' },
    ],
  },
]

export function getSpread(id: string): Spread | undefined {
  return SPREADS.find((s) => s.id === id)
}

/** 질문 문구로 세 시기 라벨을 추정한다. 못 정하면 null (LLM이 정한다) */
export function guessPeriodLabels(category: Category | null): string[] | null {
  if (!category || category.id === 'today') return ['오전', '오후', '저녁']
  const q = category.prompt
  if (/오늘|내일|하루|모레|당일/.test(q)) return ['오전', '오후', '저녁']
  if (/이번\s*주|다음\s*주|주말|일주일|한\s*주/.test(q)) return ['주초', '주중', '주말']
  if (/이번\s*달|다음\s*달|한\s*달|이달|월말/.test(q)) return ['초순', '중순', '하순']
  if (/올해|내년|한\s*해|일\s*년|1년|올\s*한\s*해|연말/.test(q)) return ['전반기', '중반기', '후반기']
  if (/평생|인생|앞으로\s*몇\s*년|커리어|장기/.test(q)) return ['가까운 시기', '중간 시기', '먼 시기']
  return null
}

/** 스프레드 위치에 시기 라벨을 입힌다. labels 가 없으면 추정, 추정도 없으면 초반/중반/후반 */
export function resolvePositions(
  spread: Spread,
  category: Category | null,
  labels?: string[] | null,
): SpreadPosition[] {
  const periodLabels = labels?.length === 3 ? labels : guessPeriodLabels(category)
  let i = 0
  return spread.positions.map((p) => {
    if (p.kind !== 'period') return p
    const name = periodLabels?.[i] ?? p.name
    i += 1
    return { ...p, name }
  })
}
