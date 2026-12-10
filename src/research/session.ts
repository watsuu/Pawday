/**
 * 受測者編號(pid)與工作階段。
 * 網址格式:https://<站台>/?pid=P01  (HashRouter 下 pid 要放在 # 之前;也接受 #/?pid=P01)
 * 沒有 pid 的造訪者完全不記錄。
 */

const PID_KEY = 'pawday:research:pid'
const APP_DATA_KEY = 'pawday:data:v1'
const PID_PATTERN = /^[A-Za-z0-9_-]{1,20}$/

function readPidFromUrl(): string | null {
  const fromSearch = new URLSearchParams(window.location.search).get('pid')
  const hashQuery = window.location.hash.split('?')[1] ?? ''
  const fromHash = new URLSearchParams(hashQuery).get('pid')
  const pid = (fromSearch ?? fromHash)?.trim()
  return pid && PID_PATTERN.test(pid) ? pid.toUpperCase() : null
}

function safeGet(key: string) {
  try { return localStorage.getItem(key) } catch { return null }
}
function safeSet(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* 無痕模式 */ }
}

export interface ResearchSession {
  pid: string
  sessionId: string
  device: 'mobile' | 'tablet' | 'desktop'
}

let current: ResearchSession | null = null

export function deviceType(): ResearchSession['device'] {
  const w = window.innerWidth
  return w < 600 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop'
}

/** 在 React 掛載前呼叫:解析 pid,換新受測者時清空原型資料讓大家從同一起點開始 */
export function initSession(): ResearchSession | null {
  const urlPid = readPidFromUrl()
  const storedPid = safeGet(PID_KEY)
  if (urlPid && urlPid !== storedPid) {
    try {
      for (const k of [APP_DATA_KEY, 'pawday:settings', 'pawday:posts', 'pawday:tutorial-seen', 'pawday:a:species']) localStorage.removeItem(k)
    } catch { /* ignore */ }
    safeSet(PID_KEY, urlPid)
  }
  const pid = urlPid ?? storedPid
  if (!pid) return null
  current = {
    pid,
    // 工作階段:每次開啟網站(每個分頁載入)一個
    sessionId: Math.random().toString(36).slice(2, 12),
    device: deviceType(),
  }
  return current
}

export const getSession = () => current
