import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { seed } from './seed'
import type { AppData, Ride, Trip } from './types'
import { routeById } from '../data/routes'

/** v3:wireframe v4(華山草原改名華山1914、新增榕錦/好事貓/麗明) */
export const APP_DATA_KEY = 'pawday:data:v3'
const KEY = APP_DATA_KEY

/** §D 受測切換:網址 ?route=daan|huashan|guting(也接受 #/…?route=)→ 目前行程的終點 */
function routeParam() {
  const q = new URLSearchParams(window.location.search).get('route')
    ?? new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('route')
  return routeById(q)
}

function applyRouteParam(d: AppData): AppData {
  const r = routeParam()
  if (!r) return d
  return {
    ...d,
    trips: d.trips.map((t) => (t.id === d.activeTripId && t.end !== r.name ? { ...t, end: r.name, stops: [] } : t)),
  }
}

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return applyRouteParam({ ...seed(), ...JSON.parse(raw) })
  } catch { /* 無痕模式或資料損毀時改用種子資料 */ }
  return applyRouteParam(seed())
}

interface Ctx {
  data: AppData
  update: (fn: (d: AppData) => AppData) => void
  reset: () => void
  activeTrip: Trip
  updateTrip: (id: string, patch: Partial<Trip>) => void
  newTrip: (patch?: Partial<Trip>) => string
  setRideDraft: (patch: Partial<Ride>) => void
  toast: string | null
  showToast: (msg: string) => void
}

const AppDataContext = createContext<Ctx | null>(null)

export const uid = () => Math.random().toString(36).slice(2, 9)

export const emptyRide = (): Ride => ({
  id: uid(), purpose: '', from: '家(大安區和平東路二段)', to: '', petSize: '中型', petCount: 1,
  hasCarrier: true, needHelp: false, carType: '', price: 0, payment: '', status: 'draft',
})

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(load)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* 容量不足時略過 */ }
  }, [data])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(t)
  }, [toast])

  const update = useCallback((fn: (d: AppData) => AppData) => setData(fn), [])

  const value = useMemo<Ctx>(() => {
    const activeTrip = data.trips.find((t) => t.id === data.activeTripId) ?? data.trips[0]
    return {
      data,
      update,
      reset: () => setData(seed()),
      activeTrip,
      updateTrip: (id, patch) =>
        setData((d) => ({ ...d, trips: d.trips.map((t) => (t.id === id ? { ...t, ...patch } : t)) })),
      newTrip: (patch = {}) => {
        const id = uid()
        setData((d) => ({
          ...d,
          activeTripId: id,
          trips: [
            ...d.trips,
            { id, title: '新的行程', date: '', departTime: '', start: '家', end: '大安森林公園', stops: [], transport: '', status: 'draft', checklist: [], ...patch },
          ],
        }))
        return id
      },
      setRideDraft: (patch) => setData((d) => ({ ...d, rideDraft: { ...(d.rideDraft ?? emptyRide()), ...patch } })),
      toast,
      showToast: setToast,
    }
  }, [data, update, toast])

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppDataContext)
  if (!ctx) throw new Error('useApp must be used inside AppDataProvider')
  return ctx
}
