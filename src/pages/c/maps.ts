import type { MapPoint, StreetMapPin } from '../../components/StreetMap'

/**
 * 叫車流程的地圖資料 — 取自 Figma ⑨ v3 互動元件 2003:8916 各畫面地圖元件「縮放=遠」。
 * 座標 = StreetMap 850×850 座標(釘子 left + 13 − 圖層 left)。
 */

/** Figma 路線 SVG 的 path d(M/L 指令)→ 地圖座標點(加上 SVG 左上角在地圖圖層上的位置,再乘縮放) */
export function pathPoints(d: string, ox: number, oy: number, k = 1): MapPoint[] {
  const n = d.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? []
  const pts: MapPoint[] = []
  for (let i = 0; i + 1 < n.length; i += 2) pts.push({ x: (n[i] + ox) * k, y: (n[i + 1] + oy) * k })
  return pts
}

/** 沿折線走到比例 t(0–1)的位置 */
export function pointAlong(pts: MapPoint[], t: number): MapPoint {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.y - pts[i].y))
  let left = Math.max(0, Math.min(1, t)) * seg.reduce((a, b) => a + b, 0)
  for (let i = 0; i < seg.length; i++) {
    if (left <= seg[i] || i === seg.length - 1) {
      const r = seg[i] ? Math.min(1, left / seg[i]) : 0
      return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * r, y: pts[i].y + (pts[i + 1].y - pts[i].y) * r }
    }
    left -= seg[i]
  }
  return pts[0]
}

/** 家(我/會合點/起點):A08、C02、C07、C09 共用 */
export const HOME: MapPoint = { x: 620.32, y: 626.02 }
/** 大安森林公園(新生南路側門) */
export const PARK: MapPoint = { x: 408.5, y: 484.75 }

/** 地圖 / C02 叫車 2003:10241:圖層 (−314.37, −335.23) */
export const C02_CENTER: MapPoint = { x: 509.37, y: 551.23 }

/** 地圖 / C07 等待司機 2003:10328:圖層 (−335.41, −509.4) */
export const C07_CENTER: MapPoint = { x: 514.41, y: 609.4 }
export const C07_CAR: MapPoint = { x: 423.63, y: 594.16 }

/** 地圖 / C09 行駛中 2003:10415:圖層 (−315.24, −348.46);路線 SVG 左上 (68.27, 133.79) */
export const C09_CENTER: MapPoint = { x: 494.24, y: 548.46 }
export const C09_ROUTE = pathPoints(
  'M236.812 143.771L229.608 143.708L201.453 138.476L183.695 136.342L157.022 132.466L125.008 127.335L105.061 124.946L84.4469 121.887L57.4442 118.54L40.7548 117.026L20.2034 109.7L23.0251 98.3524L21.3989 85.8039L17.8628 70.3828L12.2817 48.2313L7.46075 35.5892L4.08411 18.6038L2.50027 9.33287L24.9945 2.50066',
  68.27 + 315.24, 133.79 + 348.46,
)

/** C07 附近可以坐下來休息的地點(彈窗地圖;會合點周邊,4 m/px) */
export const REST = [
  { name: '公園涼亭', meta: '120m・有遮蔭', x: HOME.x - 24, y: HOME.y - 18 },
  { name: '寵物友善咖啡', meta: '250m・可內用', x: HOME.x + 30, y: HOME.y - 55 },
  { name: '河堤長椅', meta: '300m・通風', x: HOME.x - 50, y: HOME.y + 56 },
]

/* ---------------- R1 確認叫車 / R2 前往目的地中(⑥ v3 景點與地圖 2004:14864) ---------------- */

/**
 * R1/R2 的地圖元件用較大範圍的 OpenStreetMap 圖層(520×520,比例尺 800 m),
 * 以 StreetMap 的 children 疊在 850 座標上:Figma 座標 × K。
 */
export const WIDE_K = 850 / 520
/** 「遠」= 圖層 520px 顯示 */
export const WIDE_ZOOM = 520 / 850

export type TripPlace = 'huashan' | 'guting'

export interface Trip {
  id: TripPlace
  name: string
  distance: string
  minutes: number
  center: MapPoint
  pins: StreetMapPin[]
  route: MapPoint[]
}

const K = WIDE_K
const me = (x: number, y: number): StreetMapPin => ({ x: x * K, y: y * K, text: '我', tone: 'dark', label: '目前位置' })

export const TRIPS: Record<TripPlace, Trip> = {
  /** 地圖 / 叫車 R1 華山草原 2004:16912(圖層 −87.02, −106.22)・R2 2004:17002(圖層 −87.02, −26.23) */
  huashan: {
    id: 'huashan',
    name: '華山草原',
    distance: '約 3.4 km・約 12 分鐘',
    minutes: 12,
    center: { x: 266.02 * K, y: 236.22 * K },
    pins: [
      me(325.28, 327.17),
      { x: 206.76 * K, y: 145.27 * K, text: '終', tone: 'primary', label: '華山草原' },
    ],
    route: pathPoints(
      'M121.018 184.397L121.38 177.461L121.483 170.033L121.779 159.202L121.981 149.255L122.188 137.815L122.613 126.549L122.491 114.67L122.729 105.801L123.035 91.8465L123.224 82.042L123.52 67.7302L123.546 62.6217L123.88 48.4743L124.114 35.5529L115.166 29.6156L105.427 29.8953L91.877 29.6535L86.6311 29.4965L71.2124 29.5361L66.3149 28.7961L54.0002 27.0884L44.4182 25.7053L33.044 23.5807L25.7872 21.7956L14.5476 18.2298L7.13752 15.9494L2.50068 2.50068',
      117.24 + 87.02, 36.55 + 106.22, K,
    ),
  },
  /** 地圖 / 叫車 R1 古亭河濱公園 2004:17266(圖層 −63.9, −224.41)・R2 2004:17356(圖層 −63.9, −144.41) */
  guting: {
    id: 'guting',
    name: '古亭河濱公園',
    distance: '約 2.8 km・約 10 分鐘',
    minutes: 10,
    center: { x: 242.9 * K, y: 354.41 * K },
    pins: [
      me(325.27, 327.17),
      { x: 160.53 * K, y: 381.65 * K, text: '終', tone: 'primary', label: '古亭河濱公園' },
    ],
    route: pathPoints(
      'M175.768 18.164L174.304 18.0707L167.968 17.1462L161.085 16.0388L149.171 14.3958L137.711 12.6561L128.422 11.2972L118.25 10.1014L106.132 7.84253L98.4334 6.99851L89.2731 5.91302L77.7458 4.80292L66.1584 3.94753L59.5646 3.30292L51.5091 2.50014L49.7362 11.5926L51.0086 19.7978L50.8659 24.479L50.2582 31.4452L49.7427 37.3477L48.5132 44.7115L41.5626 52.3034L25.0009 55.7102L2.50001 60.4831L11.0206 72.6406',
      85.61 + 63.9, 84.6 + 224.41, K,
    ),
  },
}

export const tripOf = (place?: string): Trip | undefined =>
  place === 'huashan' || place === 'guting' ? TRIPS[place] : undefined
