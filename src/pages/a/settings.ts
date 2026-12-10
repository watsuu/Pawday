/**
 * App 設定(A17)— 存在 localStorage `pawday:settings`,JSON `{ tripAlerts: boolean }`。
 * 其他頁面用 tripAlertsEnabled() 判斷「行程中異常通知」是否開啟(預設開)。
 */
const KEY = 'pawday:settings'

export interface AppSettings {
  /** 行程中異常通知:每趟只提醒一次,可直接關閉 */
  tripAlerts: boolean
}

const DEFAULTS: AppSettings = { tripAlerts: true }

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const v = JSON.parse(raw) as Partial<AppSettings>
      return { ...DEFAULTS, tripAlerts: typeof v.tripAlerts === 'boolean' ? v.tripAlerts : DEFAULTS.tripAlerts }
    }
  } catch { /* 無痕模式或資料損毀 → 預設值 */ }
  return { ...DEFAULTS }
}

export function saveSettings(patch: Partial<AppSettings>): AppSettings {
  const next = { ...loadSettings(), ...patch }
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* ignore */ }
  return next
}

/** 行程中異常通知是否開啟(預設 true) */
export function tripAlertsEnabled(): boolean {
  return loadSettings().tripAlerts
}
