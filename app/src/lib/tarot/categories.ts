// 상담내용 두 가지(직접 입력 / 오늘의 운세) 정의와 생성 헬퍼
import type { Category } from './types'

export const TODAY_CATEGORY: Category = {
  id: 'today',
  emoji: '🌙',
  label: '오늘의 운세',
  prompt: '오늘 하루, 카드가 건네는 메시지는 무엇인가요?',
}

export const QUESTION_MAX_LENGTH = 200

export function customCategory(question: string): Category {
  return {
    id: 'custom',
    emoji: '✍️',
    label: '나의 질문',
    prompt: question.trim().slice(0, QUESTION_MAX_LENGTH),
  }
}

/** 직접 입력 예시 — 생활 전반의 질문을 떠올리기 쉽게 보여 준다 */
export const QUESTION_EXAMPLES = [
  '이번 달 이사 준비, 순조롭게 흘러갈까요?',
  '요즘 연락이 뜸해진 친구와의 관계는 어떻게 될까요?',
  '올해 시작한 운동, 꾸준히 이어 갈 수 있을까요?',
  '이번 주 가족 모임에서 어떤 마음가짐이면 좋을까요?',
  '썸 타는 사람과 올해 안에 가까워질 수 있을까요?',
  '이번 주말 여행, 어떤 하루가 될까요?',
  '자격증 공부, 시험까지 잘 버틸 수 있을까요?',
  '요즘 지출이 많은데 이번 달 돈 흐름은 어떨까요?',
]
