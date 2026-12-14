/** 回憶縮圖與距離(A21、A22 共用) */
import memDaan from '../../assets/a/new/memory-daan.jpg'
import memHuashan from '../../assets/a/new/memory-huashan.jpg'
import memRiverside from '../../assets/a/new/memory-riverside.jpg'
import type { Memory } from '../../store/types'
import { MEMORY_COPY } from './places'

export function memoryThumb(m: Memory): string {
  if (m.photos[0]) return m.photos[0]
  if (m.tripTitle.includes('華山')) return memHuashan
  if (m.tripTitle.includes('河')) return memRiverside
  return memDaan
}

export function memoryDistance(m: Memory): string {
  return m.summary.match(/[\d.]+\s*km/)?.[0] ?? ''
}

/** 評分:示範回憶套用 Figma 文案(與 A16 一致,例 11/29 大安 4.0、11/22 華山 4.5) */
export function memoryRating(m: Memory): number {
  const c = MEMORY_COPY[m.id] ?? (m.id === 'm3' ? MEMORY_COPY['demo-daan'] : undefined)
  return c?.rating ?? m.rating
}
