export type Species = '狗' | '貓' | '兔' | '其他'
export type PetSize = '小型' | '中型' | '大型'
export type Transport = '寵物計程車' | '自行開車' | '大眾運輸' | '步行'
export type Payment = '信用卡' | 'LINE Pay' | 'Apple Pay' | '合作叫車 App 第三方金流'

export interface Pet {
  name: string
  species: Species | ''
  breed: string
  size: PetSize
  traits: string[]
  health: string
  photo?: string
}

export interface Place {
  id: string
  name: string
  category: string
  address: string
  facilities: string[]
  parking: string
  bring: string
  rating: number
  review: string
  hours: string
  distance: string
  x: number // 示意地圖座標 0–100
  y: number
}

export interface Trip {
  id: string
  title: string
  date: string // YYYY-MM-DD,空字串 = 尚未安排
  departTime: string
  start: string
  end: string
  stops: string[] // place name
  transport: Transport | ''
  status: 'upcoming' | 'draft' | 'done'
  checklist: { label: string; done: boolean }[]
  shareNote?: string
}

export interface Booking {
  id: string
  placeId: string
  date: string
  time: string
  people: number
  pets: number
  note: string
  status: 'confirmed' | 'cancelled'
}

export interface Ride {
  id: string
  purpose: string
  from: string
  to: string
  petSize: PetSize
  petCount: number
  hasCarrier: boolean
  needHelp: boolean
  carType: string
  price: number
  scheduledAt?: string // ISO-ish 'YYYY-MM-DD HH:mm',立即叫車則空
  returnTime?: string
  payment: Payment | ''
  status: 'draft' | 'waiting' | 'riding' | 'done' | 'scheduled' | 'cancelled'
  rating?: number
  feedback?: string
}

export interface Memory {
  id: string
  tripTitle: string
  date: string
  mood: string
  rating: number
  tags: string[]
  text: string
  photos: string[]
  companion: string
  summary: string
}

export interface HealthReport {
  id: string
  tripTitle: string
  createdAt: string
  checks: { label: string; checked: boolean; note: string }[]
  text: string
  photos: string[]
}

export interface AppData {
  pet: Pet
  trips: Trip[]
  bookings: Booking[]
  rides: Ride[]
  memories: Memory[]
  reports: HealthReport[]
  favorites: string[]
  /** 進行中的流程暫存(目前編輯的行程、叫車草稿) */
  activeTripId: string | null
  rideDraft: Ride | null
}
