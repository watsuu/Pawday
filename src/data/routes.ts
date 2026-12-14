/**
 * 路線與停靠點示範資料(規格 §B2、§B3、§C)。
 * 起點固定為「家(大安區和平東路)」;三條路線 × 三種交通方式。
 */

export type RouteId = 'daan' | 'huashan' | 'guting'
export type TravelMode = '步行' | '自行開車' | '大眾運輸'
export const TRAVEL_MODES: TravelMode[] = ['步行', '自行開車', '大眾運輸']

export const HOME_LABEL = '家（大安區和平東路）'
export const START_OPTIONS = [HOME_LABEL, '目前位置'] as const

/** 超過這個距離(公里)才建議中途停靠 */
export const STOP_THRESHOLD_KM = 2

export interface RouteStop {
  id: string
  name: string
  /** 距起點公里數;未知時以 fraction 定位 */
  fromStartKm?: number
  /** 在路線上的位置比例(0–1),由 fromStartKm / distanceKm 推得,或資料直接給 */
  fraction: number
  desc: string
}

export interface ModeInfo {
  /** 資訊卡:時間 */
  time: string
  /** 資訊卡:說明 */
  note: string
  /** 地圖左上標籤 */
  badge: string
  stops: RouteStop[]
}

export interface RouteInfo {
  id: RouteId
  /** 終點名稱 */
  name: string
  distanceKm: number
  modes: Record<TravelMode, ModeInfo>
}

const stop = (id: string, name: string, fromStartKm: number | undefined, fraction: number, desc: string): RouteStop =>
  ({ id, name, fromStartKm, fraction, desc })

export const ROUTES: Record<RouteId, RouteInfo> = {
  daan: {
    id: 'daan', name: '大安森林公園', distanceKm: 1.4,
    modes: {
      步行: { time: '約 20 分鐘', note: '沿途有人行步道，路面平坦', badge: '步行約 1.4 公里・可看人行步道', stops: [] },
      自行開車: { time: '約 8 分鐘', note: '建議停車：地下停車場，步行約 3 分鐘到入口', badge: '開車約 8 分鐘', stops: [] },
      大眾運輸: { time: '捷運＋步行約 25 分鐘', note: '搭乘捷運請使用提籠或推車', badge: '大眾運輸約 25 分鐘', stops: [] },
    },
  },
  huashan: {
    id: 'huashan', name: '華山草原', distanceKm: 3.4,
    modes: {
      步行: {
        time: '約 45 分鐘', note: '沿途大部分路段有人行步道', badge: '步行約 3.4 公里・可看人行步道',
        stops: [
          stop('hs-w1', '新生公園飲水點', 1.2, 1.2 / 3.4, '有飲水台與座椅'),
          stop('hs-w2', '市民大道旁休息區', 2.3, 2.3 / 3.4, '有遮蔭，可讓毛孩休息'),
        ],
      },
      自行開車: {
        time: '約 12 分鐘', note: '建議停車：華山文創園區旁停車場', badge: '開車約 12 分鐘',
        stops: [stop('hs-c1', '新生公園停車休息點', 1.8, 1.8 / 3.4, '可停車讓毛孩下車排泄')],
      },
      大眾運輸: {
        time: '捷運＋步行約 35 分鐘', note: '搭乘捷運請使用提籠或推車', badge: '大眾運輸約 35 分鐘',
        stops: [stop('hs-t1', '忠孝新生站出口休息區', undefined, 0.75, '轉乘後步行 5 分鐘・有遮蔭')],
      },
    },
  },
  guting: {
    id: 'guting', name: '古亭河濱公園', distanceKm: 2.8,
    modes: {
      步行: {
        time: '約 38 分鐘', note: '沿途大部分路段有人行步道', badge: '步行約 2.8 公里・可看人行步道',
        stops: [
          stop('gt-w1', '師大公園飲水點', 0.9, 0.9 / 2.8, '有飲水台'),
          stop('gt-w2', '河濱步道入口休息區', 1.8, 1.8 / 2.8, '有座椅與樹蔭'),
        ],
      },
      自行開車: {
        time: '約 10 分鐘', note: '建議停車：河濱公園停車場', badge: '開車約 10 分鐘',
        // 距終點 0.3 km
        stops: [stop('gt-c1', '河濱公園停車場旁休息區', 2.5, 2.5 / 2.8, '下車前可先讓毛孩排泄')],
      },
      大眾運輸: {
        time: '捷運＋步行約 30 分鐘', note: '搭乘捷運請使用提籠或推車', badge: '大眾運輸約 30 分鐘',
        stops: [stop('gt-t1', '古亭站 2 號出口小廣場', undefined, 0.7, '步行 6 分鐘・有座椅')],
      },
    },
  },
}

export const ROUTE_IDS: RouteId[] = ['daan', 'huashan', 'guting']
export const routeById = (id?: string | null): RouteInfo | undefined =>
  id && id in ROUTES ? ROUTES[id as RouteId] : undefined
/** 依終點名稱找路線(接受「華山 1914 草原」「河濱公園」等別名) */
export function routeByName(name?: string): RouteInfo | undefined {
  if (!name) return undefined
  if (name.includes('華山')) return ROUTES.huashan
  if (name.includes('古亭') || name.includes('河濱')) return ROUTES.guting
  if (name.includes('大安')) return ROUTES.daan
  return undefined
}

/** §B3:是否需要中途停靠與提示文字 */
export function stopAdvice(r: RouteInfo, mode: TravelMode) {
  const need = r.distanceKm > STOP_THRESHOLD_KM
  return {
    need,
    text: need
      ? `距離 ${r.distanceKm} km（超過 ${STOP_THRESHOLD_KM} km），建議中途休息`
      : `距離 ${r.distanceKm} km（${STOP_THRESHOLD_KM} km 以內），路程短，不需要中途停靠`,
    stops: need ? [...r.modes[mode].stops].sort((a, b) => a.fraction - b.fraction) : [],
  }
}

/** §C A03 行程卡 */
export const SHARED_TRIP_CARDS = [
  { id: 'daan', title: '大安森林公園晨間散步', meta: '1.4 km・約 2 小時', rating: 4.8, saves: 120 },
  { id: 'guting', title: '古亭河濱傍晚散步', meta: '2.8 km・約 1.5 小時', rating: 4.8, saves: 120 },
  { id: 'huashan', title: '華山草地野餐', meta: '3.4 km・約 2 小時', rating: 4.8, saves: 120 },
] as const

/** §B1 搜尋建議資料:每個關鍵字 3 筆(景點、行程、相關店家);route 為點擊後的 A08 路線 */
export const SEARCH_ITEMS: { label: string; kind: '景點' | '行程' | '店家'; route: RouteId }[] = [
  { label: '大安森林公園', kind: '景點', route: 'daan' },
  { label: '大安森林公園晨間散步', kind: '行程', route: 'daan' },
  { label: '大安區汪汪森林寵物餐廳', kind: '店家', route: 'daan' },
  { label: '華山草原', kind: '景點', route: 'huashan' },
  { label: '華山 1914 文創園區', kind: '店家', route: 'huashan' },
  { label: '華山草地野餐', kind: '行程', route: 'huashan' },
  { label: '古亭河濱公園', kind: '景點', route: 'guting' },
  { label: '古亭河濱傍晚散步', kind: '行程', route: 'guting' },
  { label: '古亭站寵物友善咖啡', kind: '店家', route: 'guting' },
]

/** 景點分類(A04 六選一) */
export const PLACE_CATEGORIES = ['動物醫院', '公園綠地', '寵物友善餐廳', '寵物用品店', '戶外步道', '室內展館'] as const
export type PlaceCategory = (typeof PLACE_CATEGORIES)[number]
