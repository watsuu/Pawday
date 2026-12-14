/**
 * B05–B11 示意醫院資料(Figma v3「⑤ v3 緊急醫療」;非真實醫療資訊)。
 * 地圖座標為 StreetMap 850×850 座標系(= Figma「遠」地圖圖層 px):
 *   x = 元素 left + 寬/2 − 圖層 left;y 同理。路線取自「路線(沿實際道路)」SVG 路徑點。
 */
import type { MapPoint } from '../../components/StreetMap'
import photoAnxin from '../../assets/b/hospital-anxin.jpg'
import photoSenhuo from '../../assets/b/hospital-senhuo.jpg'
import photoQingtian from '../../assets/b/hospital-qingtian.jpg'

export type HospitalId = 'anxin' | 'senhuo' | 'qingtian'
export type Animal = '犬' | '貓' | '兔' | '鳥' | '爬蟲' | '鼠類' | '刺蝟'

export interface Hospital {
  id: HospitalId
  /** B08 標題(不含「示意」) */
  name: string
  phone: string
  address: string
  distance: string
  minutes: number
  rating: string
  /** B05 卡片第三行與是否為急診(紅字) */
  emergency: string
  emergencyAlert: boolean
  animals: Animal[]
  special: string
  hours: string
  emergencyInfo: string
  parking: string
  reviews: string[]
  photo: string
  map: { hospital: MapPoint; route: MapPoint[]; center: MapPoint }
}

/** 使用者目前位置(三個地圖共用) */
export const ME: MapPoint = { x: 620.32, y: 626.02 }

export const HOSPITALS: Hospital[] = [
  {
    id: 'anxin', name: '安心動物醫院', phone: '02-0000-0001', address: '大安區和平東路二段（示意地址）',
    distance: '0.3 km', minutes: 3, rating: '4.8', emergency: '24 小時急診', emergencyAlert: true,
    animals: ['犬', '貓', '兔'], special: '特殊寵物僅收兔子',
    hours: '24 小時看診', emergencyInfo: '24 小時急診（夜間另收急診費）', parking: 'B1 停車場，可停 6 台',
    reviews: ['「半夜急診也很快處理，醫師很有耐心解釋狀況。」（示意）', '「櫃台會先問物種和體重，建議出發前打電話。」（示意）'],
    photo: photoAnxin,
    map: {
      hospital: { x: 541.38, y: 614.82 },
      route: [ME, { x: 610.18, y: 624.89 }, { x: 582.62, y: 620.58 }, { x: 561.78, y: 617.11 }, { x: 541.38, y: 614.82 }],
      center: { x: 580.85, y: 620.42 },
    },
  },
  {
    id: 'senhuo', name: '森活特寵動物醫院', phone: '02-0000-0002', address: '大安區信義路三段（示意地址）',
    distance: '1.2 km', minutes: 5, rating: '4.7', emergency: '夜間急診需先電話預約', emergencyAlert: true,
    animals: ['犬', '貓', '兔', '鳥', '爬蟲', '鼠類', '刺蝟'], special: '可看特殊寵物，請先告知物種',
    hours: '10:00–21:00（週二公休）', emergencyInfo: '夜間急診需先電話預約', parking: '路邊停車格',
    reviews: ['「家裡的玄鳳在這裡看得很仔細，爬蟲也有專門器材。」（示意）', '「櫃台會先問物種和體重，建議出發前打電話。」（示意）'],
    photo: photoSenhuo,
    map: {
      hospital: { x: 548.34, y: 389.98 },
      route: [
        ME, { x: 621.06, y: 622.03 }, { x: 621.66, y: 593.79 }, { x: 621.89, y: 572.76 }, { x: 622.78, y: 535.55 },
        { x: 623.74, y: 508.69 }, { x: 623.83, y: 486.27 }, { x: 624.81, y: 455.3 }, { x: 625.17, y: 430.17 },
        { x: 625.46, y: 395.8 }, { x: 617.71, y: 390.36 }, { x: 585.62, y: 390.13 }, { x: 581.38, y: 390.02 }, { x: 548.34, y: 389.98 },
      ],
      center: { x: 584.33, y: 508 },
    },
  },
  {
    id: 'qingtian', name: '晴天犬貓醫院', phone: '02-0000-0003', address: '大安區和平東路一段（示意地址）',
    distance: '0.7 km', minutes: 4, rating: '4.5', emergency: '無夜間急診', emergencyAlert: false,
    animals: ['犬', '貓'], special: '不收特殊寵物',
    hours: '09:00–22:00', emergencyInfo: '無夜間急診', parking: '無專屬停車場',
    reviews: ['「平日看診不用等太久，洗牙說明得很清楚。」（示意）', '「櫃台會先問物種和體重，建議出發前打電話。」（示意）'],
    photo: photoQingtian,
    map: {
      hospital: { x: 451.2, y: 603.4 },
      route: [
        ME, { x: 613.12, y: 625.96 }, { x: 588.34, y: 621.34 }, { x: 574.49, y: 619.26 }, { x: 544.56, y: 614.6 },
        { x: 511.11, y: 610.4 }, { x: 489.73, y: 607.17 }, { x: 467.96, y: 604.14 }, { x: 451.2, y: 603.4 },
      ],
      center: { x: 535.76, y: 614.71 },
    },
  },
]

/** 距離(km)數值,用來找最近的醫院 */
const km = (h: Hospital) => parseFloat(h.distance)
/** B05「一鍵導航前往最近的醫院」= 符合篩選、距離最近的醫院 */
export const nearestOf = (list: Hospital[]): Hospital | undefined =>
  list.reduce<Hospital | undefined>((best, h) => (!best || km(h) < km(best) ? h : best), undefined)

export const hospitalOf = (id: string | undefined): Hospital => HOSPITALS.find((h) => h.id === id) ?? HOSPITALS[0]
export const fullName = (h: Hospital) => `${h.name}（示意）`

/** B05 篩選(元件 2004:12495):最後一顆合併 爬蟲／鼠／刺蝟 */
export const FILTERS = ['全部', '犬', '貓', '兔', '鳥', '爬蟲／鼠／刺蝟'] as const
export type Filter = (typeof FILTERS)[number]
export const matchesFilter = (h: Hospital, f: Filter) =>
  f === '全部' ? true
    : f === '爬蟲／鼠／刺蝟' ? h.animals.some((a) => a === '爬蟲' || a === '鼠類' || a === '刺蝟')
      : h.animals.includes(f)
