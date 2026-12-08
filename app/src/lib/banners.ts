// 사이트 하단 사내 서비스 배너의 기본값과, ConfigMap(banners.json) 설정을 합치는 로직

export type BannerId =
  | 'vulture'
  | 'laya-builder'
  | 'assa'
  | 'glamping'
  | 'infra-gpu'
  | 'kosb'

export interface Banner {
  id: BannerId
  title: string
  tagline: string
  /** 비어 있으면 링크 없이 표시만 한다 */
  url: string
}

export const DEFAULT_BANNERS: Banner[] = [
  {
    id: 'vulture',
    title: 'Vulture',
    tagline: '놀고 있는 자원으로 돌리는 컨테이너 배치 작업. HTCondor 작업 제출·조회 콘솔',
    url: 'https://vulture.onkakao.net',
  },
  {
    id: 'laya-builder',
    title: 'Laya Builder',
    tagline: 'Infra Laya 학습 플랫폼. 분류·판정 모델을 학습하고 이미지로 받아 가세요',
    url: 'https://laya-builder.onkakao.net',
  },
  {
    id: 'assa',
    title: 'ASSA',
    tagline: 'AWX(Ansible) 기반 서버 자동화. 플레이북 한 번으로 전사 서버 작업을',
    url: '',
  },
  {
    id: 'glamping',
    title: 'Glamping',
    tagline: 'SE 전용 웹툴. Prod Krane·Half_Prod·DKOSv3 작업과 권한 승인',
    url: 'https://glamping.onkakao.net',
  },
  {
    id: 'infra-gpu',
    title: 'infra-gpu',
    tagline: '인프라 GPU 서비스',
    url: '',
  },
  {
    id: 'kosb',
    title: 'KOSB',
    tagline: '사내 인프라 서비스',
    url: '',
  },
]

/** banners.json 모양. 모든 필드는 선택이며 없으면 기본값을 쓴다 */
export interface BannerConfig {
  enabled?: boolean
  banners?: Partial<
    Record<BannerId, { enabled?: boolean; url?: string; title?: string; tagline?: string }>
  >
}

export interface BannersResponse {
  enabled: boolean
  banners: Banner[]
}

export function resolveBanners(config: BannerConfig | null): BannersResponse {
  const enabled = config?.enabled ?? true
  if (!enabled) return { enabled: false, banners: [] }
  const banners = DEFAULT_BANNERS.flatMap((b) => {
    const o = config?.banners?.[b.id]
    if (o?.enabled === false) return []
    const url = typeof o?.url === 'string' ? o.url.trim() : b.url
    return [
      {
        ...b,
        title: o?.title?.trim() || b.title,
        tagline: o?.tagline?.trim() || b.tagline,
        // http(s) 주소만 링크로 쓴다
        url: /^https?:\/\//.test(url) ? url : '',
      },
    ]
  })
  return { enabled: banners.length > 0, banners }
}
