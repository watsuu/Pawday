import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { seed } from './seed'
import type { AppData, Ride, Trip } from './types'

const KEY = 'pawday:data:v1'

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...seed(), ...JSON.parse(raw) }
  } catch { /* 無痕模式或資料損毀時改用種子資料 */ }
  return seed()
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
