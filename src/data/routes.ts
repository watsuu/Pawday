/**
 * 路線與停靠點示範資料(規格 §B2、§B3、§C)。
 * 起點固定為「家(大安區和平東路)」;六條路線 × 三種交通方式。
 * 大安/華山/古亭有實際道路路線;榕錦/好事貓/麗明(Figma ⑫ v4 4161:*)為直線距離估算的示意路線。
 */

export type RouteId = 'daan' | 'huashan' | 'guting' | 'rongjin' | 'haoshimao' | 'liming'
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
  /** 示意路線:距離為直線估算,停靠建議只有一段文字(無可加入的停靠點) */
  schematic?: { hint: string }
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
    id: 'huashan', name: '華山1914', distanceKm: 3.4,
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
  rongjin: {
    id: 'rongjin', name: '榕錦時光園區', distanceKm: 2.4,
    schematic: { hint: '可順路到大安森林公園讓毛孩休息（距起點直線約 1.4 km）。' },
    modes: {
      步行: { time: '約 40 分鐘', note: '時間依直線距離估算，實際路線以導航為準', badge: '步行約 40 分鐘', stops: [] },
      自行開車: { time: '約 10 分鐘', note: '停車：請出發前確認周邊停車場', badge: '開車約 10 分鐘', stops: [] },
      大眾運輸: { time: '捷運＋步行約 20 分鐘', note: '東門站 3 號出口或古亭站 5 號出口，步行約 10 分鐘；搭乘捷運請使用提籠或推車', badge: '捷運＋步行約 20 分鐘', stops: [] },
    },
  },
  haoshimao: {
    id: 'haoshimao', name: '好事貓 八德店', distanceKm: 2.7,
    schematic: { hint: '建議出發前先讓毛孩排泄；途中視狀況於公園或綠地休息。' },
    modes: {
      步行: { time: '約 45 分鐘', note: '時間依直線距離估算，實際路線以導航為準', badge: '步行約 45 分鐘', stops: [] },
      自行開車: { time: '約 10 分鐘', note: '停車：請出發前確認周邊停車場', badge: '開車約 10 分鐘', stops: [] },
      大眾運輸: { time: '大眾運輸＋步行約 20 分鐘', note: '搭乘前請確認各業者的寵物規定，並使用提籠或推車', badge: '大眾運輸約 20 分鐘', stops: [] },
    },
  },
  liming: {
    id: 'liming', name: '麗明動物醫院', distanceKm: 9.7,
    schematic: { hint: '可順路到古亭河濱公園的古亭狗活動區讓毛孩排泄放電（距起點直線約 2.2 km）。' },
    modes: {
      步行: { time: '約 2 小時 50 分鐘', note: '距離較遠，建議改用開車或大眾運輸', badge: '步行約 2 小時 50 分鐘', stops: [] },
      自行開車: { time: '約 40 分鐘', note: '來院前請先電話聯繫 02-8687-3377（夜間急診請提前告知）', badge: '開車約 40 分鐘', stops: [] },
      大眾運輸: { time: '公車＋步行約 60 分鐘', note: '公車「金門街」站下車，步行約 1 分鐘；搭乘前請確認各業者的寵物規定', badge: '公車＋步行約 60 分鐘', stops: [] },
    },
  },
}

export const ROUTE_IDS: RouteId[] = ['daan', 'huashan', 'guting', 'rongjin', 'haoshimao', 'liming']
export const routeById = (id?: string | null): RouteInfo | undefined =>
  id && id in ROUTES ? ROUTES[id as RouteId] : undefined
/** 依終點名稱找路線(接受「華山 1914 草原」「河濱公園」等別名) */
export function routeByName(name?: string): RouteInfo | undefined {
  if (!name) return undefined
  if (name.includes('榕錦')) return ROUTES.rongjin
  if (name.includes('好事貓')) return ROUTES.haoshimao
  if (name.includes('麗明')) return ROUTES.liming
  if (name.includes('華山')) return ROUTES.huashan
  if (name.includes('古亭') || name.includes('河濱')) return ROUTES.guting
  if (name.includes('大安')) return ROUTES.daan
  return undefined
}

/** §B3:是否需要中途停靠與提示文字 */
export function stopAdvice(r: RouteInfo, mode: TravelMode) {
  const need = r.distanceKm > STOP_THRESHOLD_KM
  if (r.schematic) return { need, text: `距離 直線約 ${r.distanceKm} km（超過 ${STOP_THRESHOLD_KM} km）`, stops: [] as RouteStop[], hint: r.schematic.hint }
  return {
    need,
    hint: undefined as string | undefined,
    text: need
      ? `距離 ${r.distanceKm} km（超過 ${STOP_THRESHOLD_KM} km），建議中途休息`
      : '路程短，不需要中途停靠',
    stops: need ? [...r.modes[mode].stops].sort((a, b) => a.fraction - b.fraction) : [],
  }
}

/** §C A03 行程卡 */
export const SHARED_TRIP_CARDS = [
  { id: 'daan', title: '大安森林公園晨間散步', meta: '1.4 km・約 2 小時', rating: 4.8, saves: 120 },
  { id: 'guting', title: '古亭河濱傍晚散步', meta: '2.8 km・約 1.5 小時', rating: 4.8, saves: 120 },
  { id: 'huashan', title: '華山草地野餐', meta: '3.4 km・約 2 小時', rating: 4.8, saves: 120 },
] as const

/**
 * §B1 搜尋建議資料:每個關鍵字 3 筆(景點、行程、相關店家/交通);route 為點擊後的 A08 路線。
 * 文案依 Figma ⑬ 4007:12325(sub = 第二行說明)。
 */
export const SEARCH_ITEMS: { label: string; kind: '景點' | '行程' | '店家' | '交通'; sub: string; route: RouteId }[] = [
  { label: '大安森林公園', kind: '景點', sub: '景點・距離 1.4 km・大草地與飲水台', route: 'daan' },
  { label: '大安森林公園晨間散步', kind: '行程', sub: '其他飼主分享的行程・約 2 小時', route: 'daan' },
  { label: '大安區寵物友善餐廳', kind: '店家', sub: '景點類別・可點入探索', route: 'daan' },
  { label: '華山1914', kind: '景點', sub: '景點・距離 3.4 km・草地寬廣', route: 'huashan' },
  { label: '華山 1914 文創園區', kind: '景點', sub: '景點・可帶寵物到戶外區域', route: 'huashan' },
  { label: '華山草地野餐', kind: '行程', sub: '其他飼主分享的行程・約 3 小時', route: 'huashan' },
  { label: '古亭河濱公園', kind: '景點', sub: '景點・距離 2.8 km・河濱步道', route: 'guting' },
  { label: '古亭站周邊', kind: '交通', sub: '交通・捷運站出口與休息區', route: 'guting' },
  { label: '古亭河濱傍晚散步', kind: '行程', sub: '其他飼主分享的行程・約 1.5 小時', route: 'guting' },
]
/** A03 搜尋示範輸入 chip */
export const SEARCH_DEMOS = ['華山', '古亭', '大安'] as const

/** 停靠點卡第二行(Figma ⑫:「距起點 1.2 km・…」;接近終點時改「距終點 0.3 km・…」;無公里數時只有說明) */
export function stopMeta(r: RouteInfo, s: RouteStop): string {
  if (s.fromStartKm === undefined) return s.desc
  const toEnd = Math.round((r.distanceKm - s.fromStartKm) * 10) / 10
  return toEnd <= 0.5 ? `距終點 ${toEnd} km・${s.desc}` : `距起點 ${s.fromStartKm} km・${s.desc}`
}
/** 停靠點距起點公里數(無資料時以比例推算) */
export const stopKm = (r: RouteInfo, s: RouteStop) => s.fromStartKm ?? Math.round(r.distanceKm * s.fraction * 10) / 10

/** A08 資訊卡第一行(Figma ⑫:步行約 20 分鐘・1.4 公里 / 開車約 8 分鐘・1.4 公里 / 捷運＋步行約 25 分鐘) */
export function modeHeadline(r: RouteInfo, mode: TravelMode): string {
  const t = r.modes[mode].time
  const km = r.schematic ? `直線約 ${r.distanceKm} 公里` : `${r.distanceKm} 公里`
  if (mode === '步行') return `步行${t}・${km}`
  if (mode === '自行開車') return `開車${t}・${km}`
  return t
}
/** 交通時間(分鐘),A12 預計抵達用(「約 2 小時 50 分鐘」= 170) */
export function modeMinutes(r: RouteInfo, mode: TravelMode): number {
  const t = r.modes[mode].time
  const h = Number(/(\d+)\s*小時/.exec(t)?.[1] ?? 0)
  const m = Number(/(\d+)\s*分鐘/.exec(t)?.[1] ?? (h ? 0 : 30))
  return h * 60 + m
}
export const isTravelMode = (v: unknown): v is TravelMode => TRAVEL_MODES.includes(v as TravelMode)

/**
 * §B6 A11 提醒/注意事項(資料驅動:依路線 × 交通方式)。
 * Figma ⑯ 的 6 行為基礎;第 3 行依路線、最後一行依交通方式(開車/大眾運輸有搭乘提醒)。
 */
const PREP_PLACE_RULE: Record<RouteId, string> = {
  daan: '公園內全程牽繩',
  huashan: '草坪上全程牽繩',
  guting: '河濱全程牽繩，留意自行車',
  rongjin: '各店規定不一，入店前先確認牽繩或入籠',
  haoshimao: '入店前確認店家規定，貓咪請入籠',
  liming: '來院前先電話聯繫，候診時使用提籠或牽繩',
}
const PREP_MODE_RULES: Record<TravelMode, string[]> = {
  步行: ['過路口時縮短牽繩，留意車流'],
  自行開車: ['搭乘交通工具時，請讓毛孩使用提籠或牽繩', '開車時讓毛孩待在後座並固定好提籠'],
  大眾運輸: ['搭乘交通工具時，請讓毛孩使用提籠或牽繩', '搭乘捷運請使用提籠或推車，避開尖峰時段'],
}
export function prepReminders(route: RouteId, mode: TravelMode, petName: string): string[] {
  return [
    `出門前先讓${petName}上廁所`,
    '中午地面溫度高，避開柏油路面',
    PREP_PLACE_RULE[route],
    '每 30 分鐘補充一次水分',
    '留意草叢中的蜱蟲',
    ...PREP_MODE_RULES[mode],
  ]
}

/** A12-1 抵達後活動推薦(Figma ⑭ 4009:12485) */
export const ARRIVAL_INFO: Record<RouteId, { spots: [string, string][]; events: [string, string][] }> = {
  daan: {
    spots: [['大草地', '假日早上 7–9 點飼主最多，適合認識新朋友'], ['飲水台旁廣場', '常有飼主在此休息聊天'], ['樹蔭步道', '適合慢走，大型犬也舒適']],
    events: [['週末毛孩野餐聚', '每週六 09:00・大草地'], ['新手飼主交流時間', '每月第一個週日・森林公園廣場']],
  },
  huashan: {
    spots: [['草地中央', '視野開闊，常有小型犬玩耍'], ['文創園區戶外座位區', '可帶寵物，適合補給休息'], ['草原旁步道', '人少安靜，適合散步']],
    events: [['毛孩市集', '每月第二個週六 10:00・草原入口'], ['寵物攝影日', '每月最後一個週日・草地中央']],
  },
  guting: {
    spots: [['河濱步道入口廣場', '傍晚常有飼主聚集'], ['涼亭休息區', '有座椅與樹蔭，夏天較涼'], ['草坡', '視野好，適合拍照']],
    events: [['傍晚散步團', '每週三 18:00・步道入口'], ['河濱淨灘＋遛狗', '每月第三個週六 08:00・涼亭']],
  },
  // 以下三處依 Figma ⑱ 景點頁文案(2026/12/21 查證)
  rongjin: {
    spots: [['日式老屋戶外空間', '戶外 24 小時開放，適合拍照散步'], ['假日市集攤位', '假日有文創市集，人多時請牽短繩']],
    events: [['寵物日式和服體驗', '活動日期不固定，請先確認'], ['假日文創市集', '週末・園區戶外空間']],
  },
  haoshimao: {
    spots: [['貓用品專區', '可請店員協助挑選'], ['獸醫師諮詢', '有專業獸醫師提供諮詢服務']],
    events: [['店內服務', '可刷卡與行動支付，提供宅配']],
  },
  liming: {
    spots: [['候診區', '請讓毛孩待在提籠或牽繩內'], ['急診櫃台', '夜間急診來院前請先電話聯繫']],
    events: [['門診預約', '門診採電話預約制'], ['急診專線', '02-8687-3377・24 小時']],
  },
}

/** 行程已加入的停靠點(只取目前路線 × 交通方式有效者,依路線順序) */
export function tripStops(r: RouteInfo, mode: TravelMode, names: string[]): RouteStop[] {
  return stopAdvice(r, mode).stops.filter((s) => names.includes(s.name))
}
