/**
 * ① 行程規劃流程 v3 的示範資料(Figma 文案,display-only,不改 store/seed)。
 * 依行程終點(trip.end)查出景點,A05/A07–A13/A23 的地圖、文案都從這裡來。
 */
import type { MapPoint } from '../../components/StreetMap'
import type { Place, Species } from '../../store/types'
import { PLACES } from '../../store/seed'
import daanHero from '../../assets/a/daan-hero.jpg'
import daan1 from '../../assets/a/daan-1.jpg'
import daan2 from '../../assets/a/daan-2.jpg'
import daan3 from '../../assets/a/daan-3.jpg'
import huashanHero from '../../assets/a/huashan-hero.jpg'
import huashan1 from '../../assets/a/huashan-1.jpg'
import huashan2 from '../../assets/a/huashan-2.jpg'
import huashan3 from '../../assets/a/huashan-3.jpg'
import gutingHero from '../../assets/a/guting-hero.jpg'
import guting1 from '../../assets/a/guting-1.jpg'
import guting2 from '../../assets/a/guting-2.jpg'
import guting3 from '../../assets/a/guting-3.jpg'
import tripDaan from '../../assets/a/trip-daan.jpg'
import tripHuashan from '../../assets/a/trip-huashan.jpg'
import tripGuting from '../../assets/a/trip-guting.jpg'
import memDaan from '../../assets/a/memory-daan.jpg'
import memHuashan from '../../assets/a/memory-huashan.jpg'
import memGuting from '../../assets/a/memory-guting.jpg'
import catHero from '../../assets/a/cat-hero.jpg'
import cat1 from '../../assets/a/cat-1.jpg'
import cat2 from '../../assets/a/cat-2.jpg'
import cat3 from '../../assets/a/cat-3.jpg'

/* ================= 地圖 ================= */

/** 寬範圍地圖(800 m 比例尺):Figma 以 520px 圖層顯示,換成 850 座標系 */
export const WIDE_K = 850 / 520
const wide = (x: number, y: number): MapPoint => ({ x: x * WIDE_K, y: y * WIDE_K })
/** Figma 路線 svg:原點 + path 點(520 座標) */
const widePath = (ox: number, oy: number, pts: number[]) =>
  Array.from({ length: pts.length / 2 }, (_, i) => wide(ox + pts[i * 2], oy + pts[i * 2 + 1]))

export interface TripMapData {
  /** 使用寬範圍 OSM 圖(華山、古亭) */
  wide: boolean
  start: MapPoint
  end: MapPoint
  /** 起 → 終,沿實際道路 */
  route: MapPoint[]
  center: MapPoint
}

const DAAN_ROUTE: MapPoint[] = [
  [620.32, 626.02], [613.12, 625.96], [584.96, 620.73], [567.21, 618.59], [540.53, 614.72], [508.52, 609.59],
  [488.57, 607.2], [467.96, 604.14], [440.95, 600.79], [424.26, 599.28], [403.71, 591.95], [406.54, 580.6],
  [404.91, 568.05], [401.37, 552.63], [395.79, 530.48], [390.97, 517.84], [387.59, 500.85], [386.01, 491.58], [408.5, 484.75],
].map(([x, y]) => ({ x, y }))

/* ================= 景點 ================= */

export type TripPlaceId = 'daan' | 'huashan' | 'guting'

export interface WalkSegment { road: string; meters: number; percent: number; note: string }

export interface TripPlace {
  id: TripPlaceId
  name: string
  /** 舊資料或 seed 的別名(例:華山 1914 草原) */
  aliases: string[]
  address: string
  facilities: string
  bookLabel: string
  hours: string
  parking: string
  bring: string
  tags: string[]
  tagNote: string
  hero: string
  photos: { src: string; caption: string }[]
  rating: number
  reviews: [string, string]
  /** 步行距離(公里) */
  km: number
  duration: string
  /** A07 卡片 */
  short: string
  /** A12 導航 */
  nav: { eta: string; remain: number; turn: string; turnSub: string }
  /** A11 提醒第 3 行 */
  prepRule: string
  map: TripMapData
  /** A23 逐段人行步道(只有大安有) */
  walkway?: { summary: string; minutes: number; segments: WalkSegment[] }
}

export const TRIP_PLACES: TripPlace[] = [
  {
    id: 'daan', name: '大安森林公園', aliases: [],
    address: '台北市大安區新生南路二段 1 號', facilities: '大草地・飲水台・拾便袋箱・無障礙廁所',
    bookLabel: '預約附近店家', hours: '營業時間：全天開放（遊客中心時間請洽現場）',
    parking: '地下停車場，步行約 3 分鐘', bring: '牽繩、飲水瓶、拾便袋',
    tags: ['樹蔭多', '大草地', '需全程牽繩', '平坦好走'], tagNote: '樹蔭與草地多，假日人潮較多。',
    hero: daanHero,
    photos: [{ src: daan1, caption: '草地' }, { src: daan2, caption: '樹蔭' }, { src: daan3, caption: '步道角落' }],
    rating: 4.2,
    reviews: ['草地很大，假日人多記得牽繩，早上七點前最舒服。', '步道平整，老犬慢慢走也沒問題。'],
    km: 1.4, duration: '2 小時', short: '寵物友善・大草地・飲水台',
    nav: { eta: '10:50', remain: 1.2, turn: '900 公尺後右轉', turnSub: '進入新生南路二段，沿人行道直行' },
    prepRule: '公園內全程牽繩',
    map: { wide: false, start: { x: 620.32, y: 626.02 }, end: { x: 408.5, y: 484.75 }, route: DAAN_ROUTE, center: { x: 509.37, y: 551.23 } },
    walkway: {
      summary: '全程大部分路段有步道', minutes: 20,
      segments: [
        { road: '和平東路二段（向西）', meters: 879, percent: 98, note: '適合牽繩步行；通過路口請縮短牽繩' },
        { road: '新生南路二段（向北）', meters: 507, percent: 90, note: '適合牽繩步行；通過路口請縮短牽繩' },
      ],
    },
  },
  {
    id: 'huashan', name: '華山草原', aliases: ['華山 1914 草原', '華山草地'],
    address: '台北市中正區八德路一段 1 號周邊', facilities: '開放草坪・周邊餐飲・展覽空間',
    bookLabel: '預約店家', hours: '營業時間：草坪全天開放（展館時間依各展覽）',
    parking: '周邊收費停車場', bring: '牽繩、飲水瓶、拾便袋',
    tags: ['開放草坪', '鄰近捷運', '假日市集', '需全程牽繩'], tagNote: '市中心的開放草坪，活動日較熱鬧。',
    hero: huashanHero,
    photos: [{ src: huashan1, caption: '親人夥伴' }, { src: huashan2, caption: '草坪' }, { src: huashan3, caption: '休息時光' }],
    rating: 4.4,
    reviews: ['市集那天人很多，怕生的狗建議平日來。', '草坪好跑，旁邊就能買飲料。'],
    km: 3.4, duration: '2 小時', short: '開放草坪・周邊餐飲',
    nav: { eta: '11:24', remain: 2.9, turn: '1.3 公里後左轉', turnSub: '進入忠孝東路三段後直行' },
    prepRule: '草坪上全程牽繩，留意人潮',
    map: {
      wide: true, start: wide(325.28, 327.18), end: wide(206.76, 145.28), center: wide(266.02, 249.23),
      route: widePath(204.255, 142.79, [
        121.018, 184.397, 121.38, 177.461, 121.483, 170.033, 121.779, 159.202, 121.981, 149.255, 122.188, 137.815,
        122.613, 126.549, 122.491, 114.67, 122.729, 105.801, 123.035, 91.8465, 123.224, 82.042, 123.52, 67.7302,
        123.546, 62.6217, 123.88, 48.4743, 124.114, 35.5529, 115.166, 29.6156, 105.427, 29.8953, 91.877, 29.6535,
        86.6311, 29.4965, 71.2124, 29.5361, 66.3149, 28.7961, 54.0002, 27.0884, 44.4182, 25.7053, 33.044, 23.5807,
        25.7872, 21.7956, 14.5476, 18.2298, 7.13752, 15.9494, 2.50068, 2.50068,
      ]),
    },
  },
  {
    id: 'guting', name: '古亭河濱公園', aliases: ['河濱公園', '古亭河濱'],
    address: '台北市中正區水源路堤外', facilities: '河濱步道・自行車道・草地',
    bookLabel: '預約店家', hours: '營業時間：全天開放（汛期依公告管制）',
    parking: '堤外停車場', bring: '牽繩、飲水瓶、拾便袋',
    tags: ['視野開闊', '遮蔭少', '注意自行車', '適合傍晚'], tagNote: '開闊平坦，注意自行車道與日曬。',
    hero: gutingHero,
    photos: [{ src: guting1, caption: '水岸步道' }, { src: guting2, caption: '戶外休息' }, { src: guting3, caption: '附近店貓' }],
    rating: 4.0,
    reviews: ['傍晚風很大很舒服，記得帶水。', '自行車多，過車道要牽短一點。'],
    km: 2.8, duration: '2 小時', short: '河濱步道・草地・自行車道',
    nav: { eta: '11:17', remain: 2.4, turn: '1.1 公里後左轉', turnSub: '進入師大路後直行' },
    prepRule: '河濱全程牽繩，留意自行車',
    map: {
      wide: true, start: wide(325.27, 327.17), end: wide(160.53, 381.65), center: wide(242.9, 354.41),
      route: widePath(149.515, 309.013, [
        175.768, 18.164, 174.304, 18.0707, 167.968, 17.1462, 161.085, 16.0388, 149.171, 14.3958, 137.711, 12.6561,
        128.422, 11.2972, 118.25, 10.1014, 106.132, 7.84253, 98.4334, 6.99851, 89.2731, 5.91302, 77.7458, 4.80292,
        66.1584, 3.94753, 59.5646, 3.30292, 51.5091, 2.50014, 49.7362, 11.5926, 51.0086, 19.7978, 50.8659, 24.479,
        50.2582, 31.4452, 49.7427, 37.3477, 48.5132, 44.7115, 41.5626, 52.3034, 25.0009, 55.7102, 2.50001, 60.4831,
        11.0206, 72.6406,
      ]),
    },
  },
]

export const tripPlaceById = (id?: string) => TRIP_PLACES.find((p) => p.id === id)
/** 依名稱(含別名)找行程景點;找不到回 undefined */
export const tripPlaceByName = (name?: string) =>
  name ? TRIP_PLACES.find((p) => p.name === name || p.aliases.includes(name)) : undefined
/** 行程目前的景點(找不到時以大安為準) */
export const placeOfTrip = (end?: string) => tripPlaceByName(end) ?? TRIP_PLACES[0]

/** A08 終點選單 */
export const TRIP_ENDS = TRIP_PLACES.map((p) => p.name)

/** 沿折線取比例 t(0–1)位置的點(依長度) */
export function pointAlong(route: MapPoint[], t: number): MapPoint {
  const seg = route.slice(1).map((p, i) => Math.hypot(p.x - route[i].x, p.y - route[i].y))
  const total = seg.reduce((a, b) => a + b, 0)
  let d = Math.max(0, Math.min(1, t)) * total
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? Math.min(1, d / seg[i]) : 0
      return { x: route[i].x + (route[i + 1].x - route[i].x) * k, y: route[i].y + (route[i + 1].y - route[i].y) * k }
    }
    d -= seg[i]
  }
  return route[route.length - 1]
}

/** n 個停靠點沿路線平均分佈 */
export const stopsAlong = (route: MapPoint[], n: number) => Array.from({ length: n }, (_, i) => pointAlong(route, (i + 1) / (n + 1)))

/** 折線往一側平移 d(地圖座標),A08 步行版的綠色虛線人行步道 */
export function offsetPolyline(route: MapPoint[], d: number): MapPoint[] {
  const n = route.length
  return route.map((p, i) => {
    const a = route[Math.max(0, i - 1)], b = route[Math.min(n - 1, i + 1)]
    const dx = b.x - a.x, dy = b.y - a.y
    const len = Math.hypot(dx, dy) || 1
    return { x: p.x - (dy / len) * d, y: p.y + (dx / len) * d }
  })
}

/* ================= A05 非行程景點(seed 的店家等)================= */

export interface PlaceView {
  id: string
  name: string
  address: string
  facilities: string
  bookLabel: string
  hours: string
  parking: string
  bring: string
  tags: string[]
  tagNote: string
  hero?: string
  photos: { src: string; caption: string }[]
  rating: number
  reviews: string[]
  tripPlace?: TripPlace
}

/** 店家補充文案(Figma A06) */
export const SHOP_COPY: Record<string, { hours: string; tags: string[] }> = {
  wangwang: { hours: '11:00–20:00（週一公休）', tags: ['大型犬可', '室內可', '免簽繩區', '提供水碗'] },
}

/** ⑩ A05 依 A04 所選分類(2115:11272;公園綠地 = 大安森林公園) */
const catPhotos = (a: string, b: string, c: string) => [{ src: cat1, caption: a }, { src: cat2, caption: b }, { src: cat3, caption: c }]
export const CATEGORY_PLACES: Record<string, PlaceView> = {
  hospital: {
    id: 'hospital', name: '汪喵動物醫院', address: '台北市大安區和平東路二段 76 號・1.2 km', facilities: '門診・急診・住院・犬貓分區候診',
    bookLabel: '預約附近店家', hours: '營業時間：週一至週六 09:00–21:00（急診 24 小時）',
    parking: '附近路邊停車格，步行約 2 分鐘', bring: '寵物手冊、疫苗紀錄、提籠或牽繩',
    tags: ['可預約門診', '24 小時急診', '犬貓分區', '請準備提籠'], tagNote: '建議先預約門診；急診請先來電確認收治狀況。',
    hero: catHero, photos: catPhotos('候診區', '診間', '藥局櫃台'), rating: 4.6,
    reviews: ['醫生很有耐心，候診區貓狗分開，狗狗比較不緊張。', '晚上也能收急診，先打電話確認很安心。'],
  },
  restaurant: {
    id: 'restaurant', name: '毛孩食光咖啡', address: '台北市大安區忠孝東路四段 216 巷 8 號・0.9 km', facilities: '戶外座位・寵物餐點・提供水碗・可入內用餐',
    bookLabel: '預約附近店家', hours: '營業時間：週二至週日 10:00–20:00（週一公休）',
    parking: '無專用車位，附近有收費停車場', bring: '牽繩、坐墊、備用水碗',
    tags: ['可入內用餐', '戶外座位', '有寵物餐', '需全程牽繩'], tagNote: '假日尖峰建議先訂位；大型犬請先來電確認座位。',
    hero: catHero, photos: catPhotos('戶外座位', '寵物餐', '店內一角'), rating: 4.4,
    reviews: ['店員很喜歡狗，會主動送水碗。', '假日一定要先訂位，不然要等很久。'],
  },
  shop: {
    id: 'shop', name: '毛孩小舖', address: '台北市大安區永康街 31 巷 5 號・1.6 km', facilities: '飼料・零食・外出用品・美容洗澡',
    bookLabel: '預約附近店家', hours: '營業時間：每日 11:00–21:00',
    parking: '附近公有停車場，步行約 5 分鐘', bring: '寵物手冊、牽繩（可現場試用商品）',
    tags: ['可帶寵物入內', '試吃試用', '美容服務', '外出用品齊全'], tagNote: '可帶毛孩試穿胸背帶與外出用品；美容請提前預約。',
    hero: catHero, photos: catPhotos('商品區', '試吃區', '美容區'), rating: 4.3,
    reviews: ['可以讓狗狗試穿，尺寸挑得很準。', '美容要預約，假日常常滿檔。'],
  },
  trail: {
    id: 'trail', name: '碧湖環湖步道', address: '台北市內湖區成功路五段（碧湖公園周邊）・5.8 km', facilities: '環湖步道・遮蔭路段・涼亭休憩・需全程牽繩',
    bookLabel: '預約附近店家', hours: '營業時間：全天開放（日落後建議攜帶照明）',
    parking: '公園周邊路邊停車，假日較難找', bring: '牽繩、飲水瓶、拾便袋、驅蟲用品',
    tags: ['環湖步道', '需全程牽繩', '有遮蔭', '傍晚較涼'], tagNote: '繞行一圈約 1.5 小時；夏季請避開正午高溫時段。',
    hero: catHero, photos: catPhotos('湖畔步道', '遮蔭路段', '休息涼亭'), rating: 4.5,
    reviews: ['傍晚來走最舒服，風景很好。', '路面平坦，小型犬也走得輕鬆。'],
  },
  indoor: {
    id: 'indoor', name: '寵物生活展覽館', address: '台北市南港區經貿二路 1 號・8.4 km', facilities: '室內展區・冷氣空調・推車可入・雨天好去處',
    bookLabel: '預約附近店家', hours: '營業時間：週二至週日 10:00–18:00',
    parking: '館內地下停車場，步行約 3 分鐘', bring: '推車或提籠、尿墊、疫苗證明',
    tags: ['室內冷氣', '需推車或提籠', '需疫苗證明', '雨天可去'], tagNote: '小型犬需使用推車或提籠；入場前請出示疫苗證明。',
    hero: catHero, photos: catPhotos('展區入口', '休息區', '互動展區'), rating: 4.1,
    reviews: ['下雨天也能帶狗狗逛，冷氣很舒服。', '入場要看疫苗證明，記得先準備。'],
  },
}

export function placeView(id?: string): PlaceView {
  if (id && CATEGORY_PLACES[id]) return CATEGORY_PLACES[id]
  const tp = tripPlaceById(id)
  if (tp) return { ...tp, tripPlace: tp }
  const p: Place = PLACES.find((x) => x.id === id) ?? PLACES[0]
  const viaName = tripPlaceByName(p.name)
  if (viaName) return { ...viaName, tripPlace: viaName }
  return {
    id: p.id, name: p.name, address: p.address, facilities: p.facilities.join('・'), bookLabel: '預約店家',
    hours: `營業時間：${SHOP_COPY[p.id]?.hours ?? p.hours}`, parking: p.parking, bring: p.bring,
    tags: SHOP_COPY[p.id]?.tags ?? p.facilities.slice(0, 4), tagNote: p.category, photos: [],
    rating: p.rating, reviews: [p.review],
  }
}

/* ================= A03 其他飼主的行程卡 ================= */

export const SHARED_CARDS = [
  { id: 's1', place: 'daan' as TripPlaceId, title: '大安森林公園晨間散步', meta: '1.4 km・約 2 小時', thumb: tripDaan, stops: ['毛孩寵物友善咖啡', '汪汪森林寵物餐廳'] },
  { id: 's3', place: 'guting' as TripPlaceId, title: '古亭河濱傍晚散步', meta: '2.8 km・約 1.5 小時', thumb: tripGuting, stops: [] as string[] },
  { id: 's2', place: 'huashan' as TripPlaceId, title: '華山草地野餐', meta: '3.4 km・約 2 小時', thumb: tripHuashan, stops: [] as string[] },
]

/* ================= A06 預約 ================= */

export const BOOKING = {
  slots: ['11:00', '11:30', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'],
  people: [1, 2, 4, 6, 10, 20, 30],
  pets: [1, 2, 3, 6, 8],
  maxPeople: 20,
  maxPets: 6,
}

/* ================= A02 寵物物種 ================= */

export type UiSpecies = '犬' | '貓' | '兔子' | '鳥類' | '特殊寵物' | '其他'
export type SpecialSub = '爬蟲' | '鼠類' | '刺蝟' | '其他特殊'
export const UI_SPECIES: UiSpecies[] = ['犬', '貓', '兔子', '鳥類', '特殊寵物', '其他']
export const SPECIAL_SUBS: SpecialSub[] = ['爬蟲', '鼠類', '刺蝟', '其他特殊']

export interface SpeciesInfo { breeds: string[]; sizes: [string, string, string]; sizeNote: string; tips: [string, string] }

export const SPECIES_INFO: Record<Exclude<UiSpecies, '特殊寵物'> | SpecialSub, SpeciesInfo> = {
  犬: { breeds: ['米克斯', '柴犬', '貴賓'], sizes: ['小型', '中型', '大型'], sizeNote: '肩高：小型 <35cm・中型 35–55cm・大型 >55cm', tips: ['全程牽繩；避開正午高溫路面', '攜帶飲水、水碗與拾便袋'] },
  貓: { breeds: ['米克斯貓', '英國短毛貓', '布偶貓'], sizes: ['幼貓', '成貓', '熟齡'], sizeNote: '幼貓 <1 歲・成貓 1–10 歲・熟齡 >10 歲', tips: ['使用外出籠或胸背帶，避免掙脫', '減少噪音刺激，讓牠先熟悉外出籠'] },
  兔子: { breeds: ['垂耳兔', '侏儒兔', '道奇兔'], sizes: ['小型', '中型', '大型'], sizeNote: '體重：小型 <2kg・中型 2–4kg・大型 >4kg', tips: ['怕熱、怕驚嚇，外出籠鋪止滑墊', '備牧草與飲水，遠離犬隻與直曬'] },
  鳥類: { breeds: ['虎皮鸚鵡', '玄鳳鸚鵡', '文鳥'], sizes: ['小型鳥', '中型鳥', '大型鳥'], sizeNote: '例：虎皮鸚鵡（小）・玄鳳（中）・金剛（大）', tips: ['使用外出籠並加遮布，避免冷風直吹', '遠離貓犬與油煙、香氛等氣味'] },
  爬蟲: { breeds: ['鬃獅蜥', '豹紋守宮', '陸龜'], sizes: ['小型', '中型', '大型'], sizeNote: '依體長與外出箱大小選擇', tips: ['注意保溫，暖暖包不可直接接觸身體', '縮短外出時間，避免劇烈溫差'] },
  鼠類: { breeds: ['黃金鼠', '天竺鼠', '蜜袋鼯（其他小寵）'], sizes: ['迷你', '小型', '中型'], sizeNote: '例：老鼠（迷你）・倉鼠（小）・天竺鼠（中）', tips: ['避免高溫（超過 26°C 易中暑）', '外出箱放墊料與飲水，減少晃動'] },
  刺蝟: { breeds: ['四趾刺蝟', '白化刺蝟', '椒鹽色刺蝟'], sizes: ['幼體', '成體', '熟齡'], sizeNote: '成體約 300–600 克', tips: ['建議維持約 24–29°C，注意保溫', '夜行性，白天外出避免頻繁打擾'] },
  其他特殊: { breeds: ['雪貂', '寵物豬', '蜜袋鼯'], sizes: ['小型', '中型', '大型'], sizeNote: '依外出籠大小選擇', tips: ['出發前先確認場所與車輛是否接受', '備好專用外出籠、飲水與保溫用品'] },
  其他: { breeds: ['請洽客服新增', '寵物魚（不建議外出）', '自訂物種'], sizes: ['小型', '中型', '大型'], sizeNote: '依外出籠大小選擇', tips: ['出發前先確認場所與車輛是否接受', '依寵物習性準備外出籠與溫度控制'] },
}

/** 畫面物種 → store 物種 */
export const toStoreSpecies = (s: UiSpecies | ''): Species | '' =>
  s === '犬' ? '狗' : s === '貓' ? '貓' : s === '兔子' ? '兔' : s ? '其他' : ''

/** 物種的簡短稱呼(A13「麻糬・犬」) */
export const SPECIES_HINT_KEY = 'pawday:a:species'
export function readSpeciesHint(): { species: UiSpecies | ''; sub: SpecialSub | '' } {
  try {
    const v = JSON.parse(localStorage.getItem(SPECIES_HINT_KEY) ?? 'null') as { species?: UiSpecies; sub?: SpecialSub } | null
    return { species: v?.species ?? '', sub: v?.sub ?? '' }
  } catch { return { species: '', sub: '' } }
}
export function writeSpeciesHint(species: UiSpecies | '', sub: SpecialSub | '') {
  try { localStorage.setItem(SPECIES_HINT_KEY, JSON.stringify({ species, sub })) } catch { /* 無痕模式 */ }
}

/** 由 store 的物種+品種推回畫面物種 */
export function uiSpeciesOf(species: Species | '', breed: string): { species: UiSpecies | ''; sub: SpecialSub | '' } {
  if (species === '狗') return { species: '犬', sub: '' }
  if (species === '貓') return { species: '貓', sub: '' }
  if (species === '兔') return { species: '兔子', sub: '' }
  if (!species) return { species: '', sub: '' }
  const hint = readSpeciesHint()
  if (hint.species && toStoreSpecies(hint.species) === '其他') return hint
  if (SPECIES_INFO.鳥類.breeds.includes(breed)) return { species: '鳥類', sub: '' }
  const sub = SPECIAL_SUBS.find((s) => SPECIES_INFO[s].breeds.includes(breed))
  return sub ? { species: '特殊寵物', sub } : { species: '其他', sub: '' }
}

export const speciesShort = (species: Species | '', breed: string) => {
  const u = uiSpeciesOf(species, breed)
  return u.sub && u.sub !== '其他特殊' ? u.sub : u.species === '特殊寵物' ? '特殊寵物' : u.species || '寵物'
}

export const PET_SIZES = ['小型', '中型', '大型'] as const
export const TRAITS = ['親人', '怕生', '活潑', '易緊張', '安靜', '黏人', '愛玩水', '怕噪音', '愛曬太陽', '需保溫', '夜行性']

/* ================= A11 / A13 / A16 ================= */

export const CHECK_ITEMS = ['牽繩與項圈', '飲用水與折疊水碗', '拾便袋', '擦腳毛巾', '訓練零食', '寵物健康手冊']
export const MEMORY_TAGS = ['景點友善', '路線順暢', '寵物開心', '愛玩水', '不再怕生', '需保溫']

/** A16 示範回憶(Figma 文案)。seed 的 m1/m2 與尚未存在的大安回憶 */
export interface DemoMemory { photo: string; time: string; title?: string; mood?: string; rating?: number; text?: string; tags?: string[]; summary?: string; date?: string }
export const MEMORY_COPY: Record<string, DemoMemory> = {
  'demo-daan': {
    photo: memDaan, time: '上午 07:30', title: '大安森林公園晨間散步', date: '2026-11-29', mood: '開心', rating: 4,
    text: '麻糬第一次到大安森林公園，草地很大可以盡情跑。生態池旁人比較多，記得牽緊。下次想更早出門避開人潮。',
    tags: ['景點友善', '路線順暢', '寵物開心'], summary: '路程 1.4 km・停留 1 小時 20 分・2 個停留點',
  },
  m2: {
    photo: memHuashan, time: '上午 10:00', mood: '開心', rating: 4.5,
    text: '帶麻糬到華山草原野餐，草坪好跑。市集那天人比較多，休息時讓牠待在身邊。',
    tags: ['景點友善', '路線順暢', '寵物開心'], summary: '路程 3.4 km・停留 2 小時・1 個停留點',
  },
  m1: {
    photo: memGuting, time: '下午 04:30', mood: '開心', rating: 5,
    text: '傍晚的河濱很涼，麻糬走得很開心。要留意自行車道，過車道時牽短一點。',
    tags: ['景點友善', '路線順暢', '寵物開心'], summary: '路程 2.8 km・停留 1 小時 40 分・1 個停留點',
  },
}
/** 依回憶標題找照片(使用者新存的回憶沒有照片時) */
export const memoryPhotoFor = (title: string) =>
  title.includes('華山') ? memHuashan : title.includes('河濱') || title.includes('古亭') ? memGuting : memDaan
/** 其他回憶縮圖的短名(Figma:「大安森林公園」) */
export const memoryShortTitle = (title: string) => (title === '大安森林公園晨間散步' ? '大安森林公園' : title)
