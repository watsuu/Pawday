import { getSession } from './session'
import { stageOf, screenOf } from './stages'

/**
 * 事件記錄:先存 localStorage 佇列,再批次送到 Apps Script(→ Google Sheet)。
 * 關分頁、斷網時資料留在佇列,下次開啟或恢復連線時補送。
 */

const ENDPOINT = import.meta.env.VITE_LOG_ENDPOINT as string | undefined
const TOKEN = (import.meta.env.VITE_LOG_TOKEN as string | undefined) ?? ''
const QUEUE_KEY = 'pawday:research:queue'
/** 本機紀錄:送出後也保留,供 /screens 匯出 JSON(§D);上限 5000 筆 */
const ARCHIVE_KEY = 'pawday:research:archive'
const FLUSH_MS = 5000
const MAX_BATCH = 50

export interface LogRow {
  /** 事件唯一碼,讓 Apps Script 可略過重送的重複資料 */
  id: string
  pid: string
  device: string
  session: string
  event: string
  stage: string
  screen: string
  route: string
  clientTime: string
  detail: string
}

let currentRoute = '/'
export const setRoute = (r: string) => { currentRoute = r }
export const getRoute = () => currentRoute

function readQueue(): LogRow[] {
  try { return JSON.parse(localStorage.getItem(QUEUE_KEY) ?? '[]') } catch { return [] }
}
function writeQueue(q: LogRow[]) {
  // 上限 3000 筆,避免未設定網址時無限累積
  try { localStorage.setItem(QUEUE_KEY, JSON.stringify(q.slice(-3000))) } catch { /* ignore */ }
}

function localTime(d = new Date()) {
  const p = (n: number, l = 2) => String(n).padStart(l, '0')
  return `${d.getFullYear()}/${p(d.getMonth() + 1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(), 3)}`
}

/** 記一筆事件。沒有 pid 時什麼都不做。 */
export function log(event: string, detail: Record<string, unknown> = {}) {
  const s = getSession()
  if (!s) return
  const row: LogRow = {
    id: `${s.sessionId}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    pid: s.pid,
    device: s.device,
    session: s.sessionId,
    event,
    stage: stageOf(currentRoute),
    screen: screenOf(currentRoute),
    route: currentRoute,
    clientTime: localTime(),
    detail: JSON.stringify(detail),
  }
  writeQueue([...readQueue(), row])
  try {
    const a: LogRow[] = JSON.parse(localStorage.getItem(ARCHIVE_KEY) ?? '[]')
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify([...a, row].slice(-5000)))
  } catch { /* ignore */ }
}

/** 本機事件紀錄(§D 欄位:時間戳、畫面編號、元件、動作,另附完整欄位) */
export function localEvents() {
  let rows: LogRow[] = []
  try { rows = JSON.parse(localStorage.getItem(ARCHIVE_KEY) ?? '[]') } catch { /* ignore */ }
  return rows.map((r) => {
    let d: Record<string, unknown> = {}
    try { d = JSON.parse(r.detail) } catch { /* ignore */ }
    return { ...r, timestamp: r.clientTime, component: (d.target as string) ?? '', action: r.event }
  })
}

/** 下載本機事件 JSON */
export function downloadLocalEvents() {
  const rows = localEvents()
  const blob = new Blob([JSON.stringify(rows, null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `pawday-events-${getSession()?.pid ?? 'local'}-${Date.now()}.json`
  a.click()
  URL.revokeObjectURL(a.href)
  return rows.length
}

let sending = false

/** 送出佇列。useBeacon=true 用於關頁,瀏覽器保證送出但拿不到回應。 */
export async function flush(useBeacon = false) {
  if (!ENDPOINT || sending) return
  const queue = readQueue()
  if (!queue.length) return
  const batch = queue.slice(0, MAX_BATCH)
  const body = JSON.stringify({ token: TOKEN, rows: batch })
  const drop = () => {
    const ids = new Set(batch.map((r) => r.id))
    writeQueue(readQueue().filter((r) => !ids.has(r.id)))
  }
  if (useBeacon && navigator.sendBeacon) {
    // 關頁時盡力送出,但 beacon 不保證送達,所以不從佇列移除;
    // 下次開啟會再送一次,Apps Script 以事件 ID 去除重複。
    navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain;charset=utf-8' }))
    return
  }
  sending = true
  try {
    // text/plain + no-cors:不觸發 CORS 預檢,Apps Script 可直接收到
    await fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body, keepalive: body.length < 60000 })
    drop()
  } catch {
    /* 斷網:留在佇列,下次再送 */
  } finally {
    sending = false
  }
  if (readQueue().length >= MAX_BATCH) void flush()
}

let started = false
export function startFlushing() {
  if (started || !getSession()) return
  started = true
  if (!ENDPOINT) console.warn('[research] 未設定 VITE_LOG_ENDPOINT,事件只會存在瀏覽器佇列')
  void flush()
  window.setInterval(() => void flush(), FLUSH_MS)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { log('visibility_hidden'); void flush(true) }
    else { log('visibility_visible'); void flush() }
  })
  window.addEventListener('pagehide', () => void flush(true))
  window.addEventListener('online', () => void flush())
}
