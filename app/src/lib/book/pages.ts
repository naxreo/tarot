// 운명의 책에 담긴 페이지 문구와 그림 상징, 페이지 번호 → 문구 매핑

export type Symbol =
  | 'moon'
  | 'sun'
  | 'star'
  | 'key'
  | 'eye'
  | 'door'
  | 'tree'
  | 'hourglass'
  | 'bird'
  | 'compass'
  | 'wave'
  | 'flame'
  | 'mountain'
  | 'road'
  | 'candle'
  | 'flower'

export interface BookEntry {
  /** 크게 보여 줄 짧은 답 */
  answer: string
  /** 답을 풀어 주는 한두 문장 */
  note: string
  symbol: Symbol
}

export const TOTAL_PAGES = 365

export const BOOK_ENTRIES: BookEntry[] = [
  { answer: '지금이 바로 그때입니다', note: '망설이던 시간만큼 준비는 이미 되어 있어요. 첫걸음은 작아도 괜찮습니다.', symbol: 'sun' },
  { answer: '조금 더 기다리세요', note: '열매는 익을 때 가장 달아요. 서두르지 않는 쪽이 결국 빠릅니다.', symbol: 'hourglass' },
  { answer: '답은 이미 알고 있습니다', note: '질문을 떠올렸을 때 가장 먼저 스친 마음, 그것이 답에 가깝습니다.', symbol: 'eye' },
  { answer: '혼자 들지 마세요', note: '도움을 청하는 건 약해서가 아니라 길을 아는 사람이 하는 일이에요.', symbol: 'bird' },
  { answer: '문은 생각보다 가볍습니다', note: '두드려 보기 전까지는 닫혀 있는지 알 수 없어요.', symbol: 'door' },
  { answer: '천천히, 그러나 멈추지 말고', note: '속도보다 방향이 중요한 시기입니다. 하루에 한 걸음이면 충분해요.', symbol: 'road' },
  { answer: '한 번 더 확인하세요', note: '작은 실수가 큰 수고를 부를 수 있어요. 마지막 점검이 행운을 지킵니다.', symbol: 'key' },
  { answer: '마음이 가는 쪽으로', note: '이번만큼은 계산보다 끌림을 믿어도 좋습니다.', symbol: 'flame' },
  { answer: '쉬어 가도 괜찮습니다', note: '멈춘 것이 아니라 숨을 고르는 중이에요. 잘 자고 잘 먹는 것부터.', symbol: 'moon' },
  { answer: '말로 꺼내 보세요', note: '혼자 품고 있으면 커지고, 말하면 작아지는 걱정이 있어요.', symbol: 'bird' },
  { answer: '예상 밖의 곳에서 옵니다', note: '기대하지 않던 사람, 들르지 않던 장소를 열어 두세요.', symbol: 'star' },
  { answer: '지금은 아닙니다', note: '거절이 아니라 순서의 문제예요. 때가 오면 다시 펼쳐 보세요.', symbol: 'hourglass' },
  { answer: '그렇습니다', note: '고민의 무게보다 가능성이 더 큽니다. 자신 있게 나아가세요.', symbol: 'sun' },
  { answer: '아직 보이지 않는 것이 있습니다', note: '정보를 조금 더 모으면 선택이 훨씬 쉬워질 거예요.', symbol: 'eye' },
  { answer: '작게 시작하세요', note: '큰 계획보다 오늘 할 수 있는 한 가지가 길을 엽니다.', symbol: 'tree' },
  { answer: '놓아주면 돌아옵니다', note: '붙잡을수록 멀어지는 것이 있어요. 손에 힘을 조금 빼 보세요.', symbol: 'bird' },
  { answer: '이미 충분히 잘하고 있어요', note: '스스로에게 박한 점수를 주고 있지는 않나요? 지금의 나를 인정해 주세요.', symbol: 'flower' },
  { answer: '물결을 타세요', note: '거스르기보다 흐름에 몸을 맡길 때 더 멀리 갑니다.', symbol: 'wave' },
  { answer: '한 사람의 말을 들어 보세요', note: '가까운 누군가가 이미 힌트를 건넸을지도 몰라요.', symbol: 'compass' },
  { answer: '뜻밖의 기쁨이 기다립니다', note: '평범한 하루 사이에 반가운 소식이 끼어 있을 거예요.', symbol: 'star' },
  { answer: '정리부터 하세요', note: '책상, 휴대폰, 마음. 어느 것이든 하나를 비우면 새 자리가 생깁니다.', symbol: 'candle' },
  { answer: '용기를 내도 좋습니다', note: '두려움은 당신이 그 일을 소중히 여긴다는 증거예요.', symbol: 'flame' },
  { answer: '돌아가는 길이 지름길입니다', note: '빙 둘러 가는 동안 꼭 필요한 것을 줍게 될 거예요.', symbol: 'road' },
  { answer: '높이 보세요', note: '눈앞의 문제에서 한 걸음 물러나면 전체 그림이 보입니다.', symbol: 'mountain' },
  { answer: '약속을 지키세요', note: '작은 약속 하나가 큰 신뢰로 돌아오는 시기입니다.', symbol: 'key' },
  { answer: '웃으며 넘기세요', note: '지금 심각한 일도 한 달 뒤엔 이야깃거리가 될 거예요.', symbol: 'sun' },
  { answer: '뿌리를 돌보세요', note: '성과보다 기본기, 결과보다 건강이 먼저입니다.', symbol: 'tree' },
  { answer: '새로운 문이 열립니다', note: '하나가 닫히는 것처럼 보여도 옆에서 다른 문이 열리고 있어요.', symbol: 'door' },
  { answer: '밤이 지나야 아침이 옵니다', note: '지금의 답답함은 끝이 정해진 터널이에요.', symbol: 'moon' },
  { answer: '기록해 두세요', note: '지금 떠오른 생각이 나중에 중요한 단서가 됩니다.', symbol: 'candle' },
  { answer: '비교하지 마세요', note: '남의 시계로 내 시간을 재면 늘 늦어 보입니다.', symbol: 'hourglass' },
  { answer: '먼저 손 내미세요', note: '자존심보다 관계가 소중하다면, 오늘이 좋은 날입니다.', symbol: 'flower' },
  { answer: '방향을 다시 잡으세요', note: '잘못 든 길이 아니라, 더 나은 길을 알게 된 것뿐이에요.', symbol: 'compass' },
  { answer: '그 직감이 맞습니다', note: '설명할 수 없는 느낌에도 이유가 있어요.', symbol: 'eye' },
  { answer: '조금만 더 버티세요', note: '정상은 가장 힘들 때 가장 가까이 있습니다.', symbol: 'mountain' },
  { answer: '지나간 일은 지나가게', note: '후회를 곱씹는 대신 배운 것 하나만 챙기고 내려놓으세요.', symbol: 'wave' },
  { answer: '가벼운 마음으로 하세요', note: '잘해야 한다는 부담이 오히려 발목을 잡을 수 있어요.', symbol: 'bird' },
  { answer: '기회는 다시 옵니다', note: '놓친 것 같아도 비슷한 모양으로 한 번 더 찾아올 거예요.', symbol: 'star' },
  { answer: '지금 가진 것을 보세요', note: '없는 것을 세는 대신 있는 것을 세면 마음이 넉넉해집니다.', symbol: 'flower' },
  { answer: '아니요, 다른 길이 있습니다', note: '이 방법이 아니어도 원하는 곳에 닿을 수 있어요.', symbol: 'road' },
  { answer: '불씨를 꺼뜨리지 마세요', note: '바쁘더라도 좋아하는 일 하나는 곁에 두세요.', symbol: 'flame' },
  { answer: '물어보면 쉬워집니다', note: '혼자 헤매던 일이 질문 하나로 풀릴 수 있어요.', symbol: 'key' },
  { answer: '자연 속을 걸어 보세요', note: '머리가 복잡할 땐 발을 움직이는 것이 생각을 정리합니다.', symbol: 'tree' },
  { answer: '확신이 들 때까지 지켜보세요', note: '판단을 서두르지 않으면 상대의 진짜 모습이 보입니다.', symbol: 'eye' },
  { answer: '좋은 소식이 다가옵니다', note: '기다리던 연락은 생각보다 가까이 와 있어요.', symbol: 'bird' },
  { answer: '거절해도 괜찮습니다', note: '모든 부탁을 들어줄 필요는 없어요. 내 시간도 소중합니다.', symbol: 'door' },
  { answer: '순서를 바꿔 보세요', note: '막히는 일은 잠시 미루고 쉬운 것부터 하면 흐름이 생깁니다.', symbol: 'compass' },
  { answer: '빛은 안에서 켜집니다', note: '누군가의 인정보다 내가 나를 믿는 것이 먼저예요.', symbol: 'candle' },
  { answer: '함께라면 됩니다', note: '혼자서는 어렵던 일도 손을 보태는 사람이 생기면 쉬워져요.', symbol: 'sun' },
  { answer: '계절이 바뀌고 있습니다', note: '익숙한 방식이 맞지 않는다면, 변화를 받아들일 때입니다.', symbol: 'tree' },
  { answer: '조용히 준비하세요', note: '드러내지 않고 다지는 시간이 나중에 큰 힘이 됩니다.', symbol: 'moon' },
  { answer: '즐기세요', note: '결과보다 지금 이 과정을 즐길 때 운이 따라옵니다.', symbol: 'star' },
  { answer: '진심은 전해집니다', note: '서툰 말이라도 마음을 담으면 상대는 알아챕니다.', symbol: 'flower' },
  { answer: '지갑을 닫아 두세요', note: '지금은 쓰기보다 모으는 쪽이 마음을 편하게 합니다.', symbol: 'key' },
  { answer: '파도는 지나갑니다', note: '흔들리는 지금도 곧 잔잔해져요. 중심만 잡고 계세요.', symbol: 'wave' },
  { answer: '정상에서 보는 풍경이 있습니다', note: '힘든 오르막 끝에 보상이 기다리고 있어요.', symbol: 'mountain' },
  { answer: '가까운 곳을 살피세요', note: '찾던 것은 멀리 있지 않고 이미 주변에 있을지 몰라요.', symbol: 'eye' },
  { answer: '한 번 웃어 주세요', note: '당신의 웃음 하나가 누군가의 하루를 바꿉니다.', symbol: 'sun' },
  { answer: '불필요한 것을 태우세요', note: '미련, 쌓인 물건, 오래된 걱정. 하나씩 비우면 가벼워집니다.', symbol: 'flame' },
  { answer: '시간이 답해 줄 겁니다', note: '지금 애쓴다고 바뀌지 않는 일은 시간에게 맡겨 두세요.', symbol: 'hourglass' },
  { answer: '나침반은 당신 안에 있습니다', note: '남들의 조언보다 내가 원하는 것을 다시 물어보세요.', symbol: 'compass' },
  { answer: '떠나 보세요', note: '짧은 여행, 낯선 동네 산책도 좋아요. 새 공기가 답을 줍니다.', symbol: 'road' },
  { answer: '감사한 일을 떠올리세요', note: '감사는 운을 부르는 가장 쉬운 방법입니다.', symbol: 'candle' },
  { answer: '열쇠는 대화입니다', note: '오해는 짐작에서 생기고, 대화에서 풀립니다.', symbol: 'key' },
  { answer: '별이 당신 편입니다', note: '지금 하려는 일에 작은 행운이 함께해요.', symbol: 'star' },
  { answer: '쉬운 길을 의심하세요', note: '너무 좋아 보이는 제안은 한 번 더 따져 보세요.', symbol: 'door' },
  { answer: '꽃은 제때 핍니다', note: '남보다 늦어 보여도 당신의 계절은 따로 있어요.', symbol: 'flower' },
  { answer: '깊게 숨 쉬세요', note: '결정 전에 세 번 숨을 고르면 마음이 답을 고릅니다.', symbol: 'wave' },
  { answer: '한계는 생각보다 멀리 있습니다', note: '못 할 것 같던 일도 해 보면 의외로 해냅니다.', symbol: 'mountain' },
  { answer: '오늘 밤 푹 주무세요', note: '잘 자고 일어난 아침의 판단이 가장 정확합니다.', symbol: 'moon' },
  { answer: '새가 소식을 물어 옵니다', note: '오랜만의 연락이 반가운 계기가 될 거예요.', symbol: 'bird' },
  { answer: '당신의 길을 가세요', note: '모두를 만족시킬 수는 없어요. 내 마음이 편한 쪽이 정답입니다.', symbol: 'road' },
]

/** 페이지 번호(1~TOTAL_PAGES)를 문구 하나에 고르게 대응시킨다 */
export function entryForPage(page: number): BookEntry {
  // 정수 해시로 섞어 가까운 페이지끼리 같은 문구가 이어지지 않게 한다
  let h = page * 2654435761
  h = (h ^ (h >>> 16)) >>> 0
  return BOOK_ENTRIES[h % BOOK_ENTRIES.length]
}
