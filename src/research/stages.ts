/** 路由 → 畫面編號 / 訪綱階段(《受測者訪綱:App Prototype 使用性測試》) */

export function screenOf(route: string): string {
  const m = route.match(/^\/([abc])\/(\d{2})/)
  if (m) return `${m[1].toUpperCase()}${m[2]}`
  if (route === '/' || route === '') return 'A01'
  if (route.startsWith('/screens')) return 'INDEX'
  return 'A01'
}

const STAGE: Record<string, string> = {
  A01: '0B 開場',
  A02: '1A 建立寵物資料',
  A03: '1B 尋找靈感', A04: '1B 尋找靈感', A05: '1B 尋找靈感',
  A06: '1C 預約店家', A14: '1C 預約店家',
  A07: '1D 規劃路線', A08: '1D 規劃路線', A09: '1D 規劃路線', A15: '1D 規劃路線',
  A10: '1E 分享與行前', A11: '1E 分享與行前', A12: '1E 分享與行前',
  A13: '其他(回憶)', A16: '其他(回憶)',
  A17: '設定',
  B01: '2A 異常通知',
  B02: '2B 尋求協助', B03: '2B 尋求協助', B04: '2B 尋求協助',
  B05: '2C 緊急求救', B07: '2C 緊急求救', B08: '2C 緊急求救',
  B06: '2D 後續行程',
  C01: '2E 叫車設定', C02: '2E 叫車設定', C03: '2E 叫車設定', C04: '2E 叫車設定',
  C05: '2F 預約與付款', C06: '2F 預約與付款', C12: '2F 預約與付款',
  C07: '2G 等待與上車', C08: '2G 等待與上車', C11: '2G 等待與上車',
  C09: '2H 乘車與評價', C10: '2H 乘車與評價',
}

export const stageOf = (route: string) => STAGE[screenOf(route)] ?? ''
