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
