export type Arcana = 'major' | 'minor'
export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles'

export interface TarotCard {
  id: number
  slug: string
  name: string
  nameKo: string
  arcana: Arcana
  suit?: Suit
  number?: number
  keywords: {
    upright: string[]
    reversed: string[]
  }
  meaning: {
    upright: string
    reversed: string
  }
  description: string
}

export interface DrawnCard {
  card: TarotCard
  isReversed: boolean
  position: number
}

export type SpreadId = 'one' | 'three' | 'five'

export interface SpreadPosition {
  name: string
  description: string
  /** period: 세 시기 중 하나(라벨은 상황에 맞게 바뀜), lucky/unlucky: 행운·불운 포인트 */
  kind: 'overall' | 'period' | 'lucky' | 'unlucky'
}

export interface Spread {
  id: SpreadId
  name: string
  cardCount: number
  description: string
  positions: SpreadPosition[]
}

export type CategoryId = 'custom' | 'today'

export interface Category {
  id: CategoryId
  emoji: string
  label: string
  /** 오늘의 운세는 고정 문구, 직접 입력은 사용자가 쓴 질문 */
  prompt: string
}
