/** 回憶縮圖與距離(A21、A22 共用) */
import memDaan from '../../assets/a/new/memory-daan.jpg'
import memHuashan from '../../assets/a/new/memory-huashan.jpg'
import memRiverside from '../../assets/a/new/memory-riverside.jpg'
import type { Memory } from '../../store/types'

export function memoryThumb(m: Memory): string {
  if (m.photos[0]) return m.photos[0]
  if (m.tripTitle.includes('華山')) return memHuashan
  if (m.tripTitle.includes('河')) return memRiverside
  return memDaan
}

export function memoryDistance(m: Memory): string {
  return m.summary.match(/[\d.]+\s*km/)?.[0] ?? ''
}
