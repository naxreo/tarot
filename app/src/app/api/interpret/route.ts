// KAP LLM에게 타로 결과 해석을 요청하는 서버 사이드 API 라우트

import { NextResponse } from 'next/server'
import { kapChat } from '@/lib/api/kap'

export const runtime = 'nodejs'

type PositionKind = 'overall' | 'period' | 'lucky' | 'unlucky'

interface CardInput {
  name: string
  nameKo: string
  arcana: 'major' | 'minor'
  suit?: string
  isReversed: boolean
  positionName?: string
  positionDescription?: string
  positionKind?: PositionKind
  baseKeywords: string[]
  baseMeaning: string
}

interface InterpretRequest {
  category: { id?: string; label: string; prompt: string } | null
  spread: { id?: string; name: string; description: string; cardCount: number }
  /** 클라이언트가 질문에서 추정한 세 시기 라벨. null 이면 LLM이 정한다 */
  periodLabels?: string[] | null
  cards: CardInput[]
}

export interface InterpretResponse {
  periodLabels?: string[]
  perCard: {
    headline: string
    interpretation: string
    advice: string
    points?: string[]
  }[]
  overall: { title: string; message: string; guidance: string }
}

const SYSTEM_PROMPT = `당신은 따뜻하고 솔직한 동네 언니/형 같은 타로 리더입니다. 점쟁이가 아니라, 카드를 빌려 상대의 일상을 같이 정리해 주는 사람입니다.

쓰기 규칙 (반드시 지킨다).
- 일상의 언어로 씁니다. 회사 이야기에만 머물지 말고 질문에 맞는 생활 장면을 고릅니다.
  가족, 연인·썸, 친구, 이웃, 건강·잠·식사, 운동, 돈·소비·저축, 공부·시험, 이사·집안일, 취미, 반려동물, 여행·이동, 쉬는 날, 혼자 있는 시간 같은 구체적인 맥락으로 씁니다.
- 질문이 특정 분야(예. 연애)를 묻지 않으면 한 분야로 몰지 말고 생활 전반에서 골고루 장면을 고릅니다.
- 은유·선문답·철학적 수사는 금지. "구속을 풀어낸다", "해방의 에너지", "운명의 흐름" 같은 표현 쓰지 않습니다.
- 추상명사 나열 금지. 균형·해방·통찰·에너지·본질·조화·흐름 같은 단어는 사용해도 한 문장에 하나까지만.
- "〜하는 순간 〜이 찾아올 것이고", "〜을 위한 기반이 됩니다" 식의 자기계발서 투는 지양합니다.
- 수동태 "〜되어 있습니다" 도 피하고 "〜해보세요", "〜이 도움이 될 수 있어요" 같은 구어체로 씁니다.
- 운명을 단정하지 않고, "〜할 수 있어요", "〜을 권해요" 같은 가능성 어조를 씁니다.

나쁜 예 (피해야 함).
“과거의 무모함은 현재에 균형 잡힌 나눔으로 전환되었고, 그 균형이 미래의 해방을 위한 기반이 됩니다.”

좋은 예 (이 방향, 상황별).
- 일. “예전엔 혼자 다 해야 한다는 마음으로 운전대 잡았다면, 요즘은 주변 사람들과 조금씩 나눠 들고 있는 거 같아요. 그 리듬이 계속되면 하지 않아도 되는 일까지 떠안던 부담을 덜 수 있을 거예요.”
- 가족. “주말에 부모님 전화를 ‘나중에 다시 걸게’ 하고 넘긴 적이 있다면, 이번엔 5분이라도 먼저 걸어 보세요. 별말 없이 끝나도 서로 마음이 한결 가벼워질 수 있어요.”
- 연애·썸. “답장을 기다리며 휴대폰을 자꾸 뒤집어 보는 저녁이 이어지고 있다면, 오늘은 내가 궁금한 걸 짧게 먼저 물어보는 쪽이 마음이 편할 거예요.”
- 친구. “단톡방에서 대화가 내 말 다음에 끊겨서 신경 쓰였다면, 크게 의미 두지 않아도 괜찮아요. 다들 각자 바쁜 시기일 수 있어요.”
- 건강·잠. “자기 전 휴대폰 보는 시간이 길어져 아침마다 몸이 무겁다면, 오늘은 알람을 침대에서 먼 곳에 두고 자 보세요.”
- 돈. “배달 앱 결제 알림이 잦아진 한 주였다면, 이번 주말엔 장을 한 번 봐서 냉장고부터 채워 두는 게 지갑에도 마음에도 도움이 돼요.”
- 공부·시험. “책상에 앉으면 정리부터 하다가 시간이 가는 날이 많았다면, 오늘은 딱 25분만 타이머를 맞추고 문제 하나부터 풀어 보세요.”
- 이사·집안일. “미뤄 둔 이사 견적 비교가 마음 한켠에 걸려 있다면, 오늘은 업체 두 곳에만 문의를 넣어 두는 것으로 충분해요.”
- 취미·쉬는 날. “쉬는 날에도 뭔가 해야 할 것 같아 결국 아무것도 못 즐겼다면, 이번엔 ‘아무것도 안 하기’를 일정으로 잡아도 괜찮아요.”
- 반려동물·이웃·여행 등 다른 생활 장면도 같은 방식으로 구체적으로 씁니다.

출력은 반드시 지정된 JSON 스키마를 그대로 따르며, 다른 설명·머리말·코드펜스 없이 JSON만 반환합니다.`

function spreadGuide(req: InterpretRequest): string {
  const count = req.cards.length
  if (count === 1) {
    return `이 리딩은 한 장 종합 리딩입니다. 빠르게 읽히도록 핵심만 씁니다.
- 카드 해석(interpretation)은 3~4문장으로 지금 흐름 전체를 종합합니다.
- 종합 메시지(overall.message)는 2~3문장으로 짧게 정리합니다.`
  }

  const labels = req.periodLabels?.length === 3 ? req.periodLabels : null
  const periodRule = labels
    ? `세 시기 라벨은 "${labels.join('", "')}" 로 정해져 있습니다. periodLabels 에 그대로 넣고 이 시기 구분에 맞춰 해석합니다.`
    : `질문 내용에 맞는 세 시기 라벨을 직접 정해 periodLabels 에 넣습니다.
  예. 하루 일 → ["오전","오후","저녁"], 한 주 → ["주초","주중","주말"], 한 달 → ["초순","중순","하순"], 한 해 → ["전반기","중반기","후반기"], 시험·이사처럼 사건이 있는 일 → ["준비 단계","진행 중","마무리 무렵"]. 각 라벨은 6자 이내.`

  const base = `이 리딩은 앞의 세 장이 시간 순서대로 이어지는 세 시기를 나타냅니다.
- ${periodRule}
- 세 시기 카드 해석은 각 시기에 어떤 일이 생기기 쉬운지, 그때 어떻게 움직이면 좋은지 구체적으로 씁니다.`

  if (count === 5) {
    return `${base}
- 네 번째 카드는 "행운 포인트" 입니다. 이 시기에 운을 끌어올려 줄 사람·장소·시간대·행동·물건을 카드에서 읽어 해석합니다.
- 다섯 번째 카드는 "불운 포인트" 입니다. 조심하면 좋을 상황·습관·말·선택을 겁주지 않는 말투로 해석하고, 피하는 방법을 advice 로 줍니다.
- 행운 포인트 카드는 정/역방향과 관계없이 반드시 "운을 끌어올려 주는 것"으로 읽습니다. 역방향이면 "이 부분을 바로잡거나 챙기면 운이 붙는다"는 긍정 방향으로 바꿔 씁니다. 행운 자리에서 갈등·손해를 예고하지 않습니다.
- 불운 포인트 카드는 정/역방향과 관계없이 "조심하면 좋을 것"으로 읽습니다. 밝은 카드가 나와도 "들뜨거나 지나칠 때 생기는 빈틈"처럼 주의할 점으로 바꿔 씁니다.
- 행운·불운 카드에는 points 배열(짧은 태그 3개, 각 8자 이내. 예. "파란색 소품", "오후 3시", "동네 산책")을 넣습니다. 세 시기 카드에는 points 를 넣지 않습니다.`
  }
  return base
}

function buildUserPrompt(req: InterpretRequest): string {
  const { category, spread, cards } = req

  const cardsLines = cards
    .map((c, i) => {
      const orient = c.isReversed ? '역방향' : '정방향'
      const pos = c.positionName
        ? `${c.positionName}(${c.positionDescription ?? ''})`
        : `${i + 1}번째`
      const arcana =
        c.arcana === 'major'
          ? '메이저 아르카나'
          : `마이너 아르카나(${c.suit ?? ''})`
      return `- ${i + 1}번 카드 위치 ${pos} | ${c.nameKo}(${c.name}) | ${arcana} | ${orient}\n  · 기본 키워드: ${c.baseKeywords.join(', ')}\n  · 기본 의미: ${c.baseMeaning}`
    })
    .join('\n')

  const question =
    category?.id === 'custom'
      ? `사용자가 직접 적은 질문. "${category.prompt}"`
      : '오늘의 운세. 오늘 하루를 오전부터 저녁까지 어떻게 보내면 좋을지 생활 전반에서 봅니다.'

  const periodSchema =
    cards.length >= 3 ? `\n  "periodLabels": ["시기1", "시기2", "시기3"],` : ''
  const pointsSchema =
    cards.length === 5
      ? `,\n      "points": ["행운·불운 카드에만. 짧은 태그 3개"]`
      : ''

  return `다음 타로 리딩 결과를 해석해 주세요.

[질문]
${question}

[스프레드]
${spread.name} (${spread.cardCount}장) — ${spread.description}

[스프레드 해석 방식]
${spreadGuide(req)}

[뽑힌 카드]
${cardsLines}

요청사항.
1) 각 카드별로 해당 위치의 의미와 카드의 정/역방향을 함께 고려한 해석을 작성합니다. 질문이 있으면 질문에 직접 답하는 방향으로 씁니다.
2) 카드별 해석은 반드시 **구체적인 생활 장면**으로 치환합니다. 회사 장면만 반복하지 말고 질문에 맞는 장면을 고릅니다.
   - 좋은 장면 예. "퇴근길 지하철에서 멍하니 창밖을 볼 때", "친구의 연락을 답하지 못한 채 며칠이 지났을 때", "주말 아침 늦잠을 자고 일어나 밀린 빨래를 볼 때", "부모님과 통화하다 괜히 퉁명스러워졌을 때", "장바구니에 담아 둔 물건을 결제할까 고민할 때", "운동을 빼먹고 소파에 눕고 싶은 저녁", "시험 전날 책상 앞에서 집중이 안 될 때", "산책하다 강아지가 멈춰 서서 한참 냄새를 맡을 때", "여행 짐을 싸다가 빠뜨린 게 없나 다시 확인할 때".
   - **쓰지 말 표현 예시**. "에너지의 원천", "내면의 통찰", "운명의 전환점", "구속을 풀어내", "해방", "본질".
3) 카드별로 바로 시도해 볼 수 있는 행동 한 가지를 advice 로 적습니다. 예. "자기 전에 오늘 고마웠던 사람 한 명에게 메시지 한 줄 보내 보세요.", "점심 먹고 10분만 바깥 공기 쐬고 들어오세요.", "이번 주 고정 지출을 메모장에 한 줄씩 적어 보세요."
4) 마지막으로 모든 카드를 관통하는 종합 메시지를 작성합니다. 종합도 "요즘 이런 상황이고, 이런 흐름이 보이니, 이런 식으로 해볼 수 있을 거예요" 형식의 일상적 조언으로 씁니다.

다음 JSON 스키마를 정확히 따르세요. 다른 텍스트 없이 JSON만 반환합니다.

{${periodSchema}
  "perCard": [
    {
      "headline": "이 카드가 지금 당신에게 건네는 한 줄 요약 (구체적 상황 압축)",
      "interpretation": "카드 위치·정역방향·키워드를 반영한 해석. 추상어 대신 생활 장면으로 치환",
      "advice": "바로 해볼 수 있는 구체적인 행동 한 가지"${pointsSchema}
    }
  ],
  "overall": {
    "title": "리딩 전체를 관통하는 짧은 제목 (12자 이내, 일상어)",
    "message": "카드들의 흐름을 종합한 메시지. 이야기하듯 편안한 말투",
    "guidance": "이 리딩을 마음에 새기기 위한 한 줄 가이드"
  }
}

perCard 배열의 길이는 반드시 ${cards.length}이며, 입력된 카드 순서를 유지합니다.`
}

function parseJson(content: string): InterpretResponse {
  // KAP 응답이 코드펜스에 감싸 오는 경우 대비
  const fenced = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/)
  const raw = (fenced ? fenced[1] : content).trim()
  return JSON.parse(raw) as InterpretResponse
}

/** LLM이 돌려준 시기 라벨·포인트를 화면에 쓸 수 있는 모양으로 다듬는다 */
function normalize(parsed: InterpretResponse, req: InterpretRequest): InterpretResponse {
  const fixed = req.periodLabels?.length === 3 ? req.periodLabels : null
  const fromLlm =
    Array.isArray(parsed.periodLabels) &&
    parsed.periodLabels.length === 3 &&
    parsed.periodLabels.every((l) => typeof l === 'string' && l.trim())
      ? parsed.periodLabels.map((l) => l.trim().slice(0, 10))
      : undefined
  const periodLabels = req.cards.length >= 3 ? fixed ?? fromLlm : undefined

  const perCard = parsed.perCard.map((c, i) => {
    const kind = req.cards[i]?.positionKind
    const wantsPoints = kind === 'lucky' || kind === 'unlucky'
    const points =
      wantsPoints && Array.isArray(c.points)
        ? c.points.filter((p) => typeof p === 'string' && p.trim()).slice(0, 4)
        : undefined
    return { ...c, points }
  })

  return { ...parsed, periodLabels, perCard }
}

export async function POST(request: Request) {
  let body: InterpretRequest
  try {
    body = (await request.json()) as InterpretRequest
  } catch {
    return NextResponse.json({ error: 'invalid json' }, { status: 400 })
  }

  if (!body?.cards?.length || !body.spread) {
    return NextResponse.json({ error: 'missing fields' }, { status: 400 })
  }
  if (body.category?.prompt) {
    body.category.prompt = body.category.prompt.slice(0, 200)
  }

  const userPrompt = buildUserPrompt(body)

  try {
    const content = await kapChat(
      [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      {
        temperature: 0.7,
        maxTokens: 4000,
        responseFormat: { type: 'json_object' },
      },
    )

    const parsed = parseJson(content)

    if (
      !Array.isArray(parsed.perCard) ||
      parsed.perCard.length !== body.cards.length ||
      !parsed.overall
    ) {
      throw new Error('해석 응답 스키마 불일치')
    }

    return NextResponse.json(normalize(parsed, body) satisfies InterpretResponse)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'unknown error'
    console.error('[interpret] KAP 호출 실패:', message)
    return NextResponse.json(
      { error: 'kap_failed', message },
      { status: 502 },
    )
  }
}
