// ConfigMap 으로 마운트된 banners.json 을 요청마다 읽어 사이트 하단 배너 목록을 돌려주는 API

import { readFile } from 'node:fs/promises'
import { NextResponse } from 'next/server'
import { resolveBanners, type BannerConfig } from '@/lib/banners'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const CONFIG_PATH = process.env.BANNERS_CONFIG_PATH ?? '/app/config/banners.json'

export async function GET() {
  let config: BannerConfig | null = null
  try {
    config = JSON.parse(await readFile(CONFIG_PATH, 'utf-8')) as BannerConfig
  } catch (err) {
    // 파일이 없으면(로컬 개발 등) 기본값. 형식 오류는 로그만 남기고 기본값
    const code = (err as NodeJS.ErrnoException)?.code
    if (code !== 'ENOENT') {
      console.error('[banners] 설정 읽기 실패:', err instanceof Error ? err.message : err)
    }
  }
  return NextResponse.json(resolveBanners(config), {
    headers: { 'Cache-Control': 'no-store' },
  })
}
