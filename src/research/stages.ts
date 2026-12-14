/** 路由 → 畫面編號 / 訪綱階段(《受測者訪綱:App Prototype 使用性測試》) */

export function screenOf(route: string): string {
  if (route.startsWith('/a/12-1')) return 'A12-1'
  const m = route.match(/^\/([ab])\/(\d{2})/)
  if (m) {
    const sub = m[1] === 'b' && m[2] === '02' ? route.match(/^\/b\/02\/(\d)/) : null
    return `${m[1].toUpperCase()}${m[2]}${sub ? `-${sub[1]}` : ''}`
  }
  const t = route.match(/^\/t\/(\d)/)
  if (t) return `T0${t[1]}`
  if (route === '/' || route === '') return 'A01'
  if (route.startsWith('/screens')) return 'INDEX'
  return 'A01'
}

const STAGE: Record<string, string> = {
  T01: '0B 開場(新手教學)', T02: '0B 開場(新手教學)', T03: '0B 開場(新手教學)', T04: '0B 開場(新手教學)',
  A01: '0B 開場',
  A02: '1A 建立寵物資料',
  A03: '1B 尋找靈感', A04: '1B 尋找靈感', A05: '1B 尋找靈感',
  A06: '1C 預約店家', A14: '1C 預約店家',
  A07: '1D 規劃路線', A08: '1D 規劃路線', A15: '1D 規劃路線',
  A23: '1D 規劃路線',
  A11: '1E 分享與行前', A12: '1E 分享與行前', 'A12-1': '其他(回憶)',
  A13: '其他(回憶)', A16: '其他(回憶)',
  A21: '其他(回憶)', A22: '其他(回憶)',
  A17: '設定',
  B01: '2A 異常通知', A18: '2A 異常通知',
  B02: '2B 尋求協助', 'B02-1': '2B 尋求協助', 'B02-2': '2B 尋求協助', 'B02-3': '2B 尋求協助', 'B02-4': '2B 尋求協助', B03: '2B 尋求協助', B04: '2B 尋求協助',
  B05: '2C 緊急求救', B07: '2C 緊急求救', B08: '2C 緊急求救',
  B09: '2C 緊急求救', B10: '2C 緊急求救', B11: '2C 緊急求救',
  B06: '2D 後續行程',
}

export const stageOf = (route: string) => STAGE[screenOf(route)] ?? ''
