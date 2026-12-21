/**
 * ⑱ 景點專屬頁(Figma v4 4129:12787;A01 三張推薦卡、A04 六個景點)。
 * 資料基準(4131:13105):活動、地址、營業時間 2026/12/21 查證;距離為示意起點(和平東路二段)的直線估算;
 * 標示＊者尚未向場域查證,出發前請以現場公告為準。
 */
import daanHero from '../../assets/places/daan-hero.jpg'
import daan1 from '../../assets/places/daan-1.jpg'
import daan2 from '../../assets/places/daan-2.jpg'
import daan3 from '../../assets/places/daan-3.jpg'
import daanCard from '../../assets/places/daan-card.jpg'
import daanThumb from '../../assets/places/daan-thumb.jpg'
import gutingHero from '../../assets/places/guting-hero.jpg'
import guting1 from '../../assets/places/guting-1.jpg'
import guting2 from '../../assets/places/guting-2.jpg'
import guting3 from '../../assets/places/guting-3.jpg'
import gutingCard from '../../assets/places/guting-card.jpg'
import gutingThumb from '../../assets/places/guting-thumb.jpg'
import rongjinHero from '../../assets/places/rongjin-hero.jpg'
import rongjin1 from '../../assets/places/rongjin-1.jpg'
import rongjin2 from '../../assets/places/rongjin-2.jpg'
import rongjin3 from '../../assets/places/rongjin-3.jpg'
import rongjinThumb from '../../assets/places/rongjin-thumb.jpg'
import haoshimaoHero from '../../assets/places/haoshimao-hero.jpg'
import haoshimao1 from '../../assets/places/haoshimao-1.jpg'
import haoshimaoThumb from '../../assets/places/haoshimao-thumb.jpg'
import huashanHero from '../../assets/places/huashan-hero.jpg'
import huashan1 from '../../assets/places/huashan-1.jpg'
import huashan2 from '../../assets/places/huashan-2.jpg'
import huashan3 from '../../assets/places/huashan-3.jpg'
import huashanCard from '../../assets/places/huashan-card.jpg'
import huashanThumb from '../../assets/places/huashan-thumb.jpg'
import limingHero from '../../assets/places/liming-hero.jpg'
import liming1 from '../../assets/places/liming-1.jpg'
import limingThumb from '../../assets/places/liming-thumb.jpg'

export type SpotId = 'daan' | 'guting' | 'rongjin' | 'haoshimao' | 'huashan' | 'liming'

export interface Spot {
  id: SpotId
  name: string
  address: string
  tagline: string
  /** 左側按鈕:預約附近店家 → A06;查看地圖 → A23;撥打急診專線 → B07 */
  primary: { label: string; action: 'book' | 'map' | 'call' }
  hero: string
  hours: string
  transport: string
  /** 建議攜帶;麗明改為急診專線 */
  bring: string
  bringLabel: string
  /** 活動條 */
  activity: string
  /** 毛孩友善快查:適合 / 規則 / 設施 */
  quick: [string[], string[], string[]]
  photos: { src: string; caption: string }[]
  /** 照片區標題(預設「更多照片（示意照片，左右滑動）」) */
  photosTitle?: string
  /** A04 清單的短地址 */
  shortAddress: string
  /** A04 清單 */
  km: number
  category: string
  thumb: string
}

const ph = (a: [string, string], b: [string, string], c: [string, string]) =>
  [a, b, c].map(([src, caption]) => ({ src, caption }))

export const SPOTS: Record<SpotId, Spot> = {
  daan: {
    id: 'daan', shortAddress: '大安區新生南路二段 1 號', name: '大安森林公園', address: '台北市大安區新生南路二段 1 號', tagline: '都會大型公園・捷運直達・耶誕燈區',
    primary: { label: '預約附近店家', action: 'book' }, hero: daanHero,
    hours: '公園全天開放・耶誕燈區每晚 17:00–22:00', transport: '捷運大安森林公園站', bring: '牽繩、拾便袋、飲水', bringLabel: '建議攜帶',
    activity: '今日活動｜臺北耶誕愛無限 12/3–1/1，每晚 17:00–22:00 亮燈（小羊燈區、捷運站時光之樹）',
    quick: [['狗：可牽繩入園', '貓：建議入籠'], ['全程牽繩', '燈區夜間人潮多'], ['捷運站直達', '夜間燈區']],
    photos: ph([daan1, '草地'], [daan2, '樹蔭'], [daan3, '步道角落']),
    km: 1.4, category: '公園綠地', thumb: daanThumb,
  },
  guting: {
    id: 'guting', shortAddress: '中正區新店溪畔（永福橋–中正橋）', name: '古亭河濱公園', address: '台北市中正區新店溪畔（永福橋至中正橋間）', tagline: '河濱步道・古亭狗活動區 703 ㎡・賞花',
    primary: { label: '預約附近店家', action: 'book' }, hero: gutingHero,
    hours: '河濱全天開放・狗活動區時間以動保處公告為準', transport: '公車「自來水博物館」站；旁有水岸停車場', bring: '牽繩、狗便袋、飲水', bringLabel: '建議攜帶',
    activity: '今日活動｜公館聖誕季 12/5–12/31（臺北自來水園區，鄰近古亭河濱公園）',
    quick: [['狗：有專屬活動區', '貓：不適用'], ['離區需繫牽繩', '隨手清狗便'], ['雙道安全門', '洗手足台', '狗便袋箱']],
    photos: ph([guting1, '花海（示意）'], [guting2, '草地'], [guting3, '步道']),
    km: 2.2, category: '河濱・狗活動區', thumb: gutingThumb,
  },
  rongjin: {
    id: 'rongjin', shortAddress: '大安區金華街 167 號 1 樓', name: '榕錦時光生活園區', address: '台北市大安區金華街 167 號 1 樓', tagline: '日式老屋園區・寵物友善・假日市集',
    primary: { label: '預約附近店家', action: 'book' }, hero: rongjinHero,
    hours: '戶外空間 24 小時・室內空間 11:00–20:00', transport: '東門站 3 號出口／古亭站 5 號出口，步行約 10 分', bring: '牽繩或外出籠', bringLabel: '建議攜帶',
    activity: '週末重點｜假日有文創市集攤販，並提供寵物日式和服體驗（活動日期不固定，請先確認）',
    quick: [['狗：寵物友善', '貓：建議入籠'], ['各店規定不一', '戶外 24h 開放'], ['寵物和服體驗', '假日市集']],
    photos: ph([rongjin1, '戶外座位（示意）'], [rongjin2, '毛孩友善（示意）'], [rongjin3, '園區步道（示意）']),
    km: 2.4, category: '寵物友善園區', thumb: rongjinThumb,
  },
  haoshimao: {
    id: 'haoshimao', shortAddress: '松山區八德路三段 32 號 1 樓', name: '寵物好事貓の專門店 八德店', address: '台北市松山區八德路三段 32 號 1 樓', tagline: '貓用品專門店・獸醫師諮詢・宅配',
    primary: { label: '查看地圖', action: 'map' }, hero: haoshimaoHero,
    hours: '每日 12:00–22:00（週一至週日）', transport: '待補（尚未查證）', bring: '外出籠、牽繩', bringLabel: '建議攜帶',
    activity: '店內重點｜有專業獸醫師提供諮詢服務、可刷卡與行動支付，提供宅配',
    quick: [['貓：專門店', '狗：洽店家'], ['入店規定洽店家', '有獸醫師諮詢'], ['刷卡／行動支付', '宅配']],
    photos: [{ src: haoshimao1, caption: '店貓（示意）' }], photosTitle: '更多照片',
    km: 2.7, category: '寵物用品店', thumb: haoshimaoThumb,
  },
  huashan: {
    id: 'huashan', shortAddress: '中正區八德路一段 1 號', name: '華山1914 文創園區', address: '台北市中正區八德路一段 1 號', tagline: '文創園區・鄰近華山公園狗活動區',
    primary: { label: '預約附近店家', action: 'book' }, hero: huashanHero,
    hours: '愛手創聖誕市集 12/24–12/27（時間請洽主辦）', transport: '捷運忠孝新生站', bring: '牽繩、外出籠', bringLabel: '建議攜帶',
    activity: '即將登場｜華山愛手創聖誕市集 12/24–12/27（華山劇場，八德路一段 1 號）',
    quick: [['狗：鄰近狗活動區', '貓：洽主辦'], ['市集入場規定洽主辦', '人潮多請牽繩'], ['華山公園狗活動區（鄰近）']],
    photos: ph([huashan1, '草地（示意）'], [huashan2, '樹蔭（示意）'], [huashan3, '草皮（示意）']),
    km: 2.9, category: '文創園區', thumb: huashanThumb,
  },
  liming: {
    id: 'liming', shortAddress: '新北市板橋區金門街 306 號 1 樓之一', name: '麗明動物醫院', address: '新北市板橋區金門街 306 號 1 樓之一', tagline: '24 小時急診・ICU 住院・高壓氧',
    primary: { label: '撥打急診專線', action: 'call' }, hero: limingHero,
    hours: '24 小時全年無休（夜間急診來院前請先電話聯繫）', transport: '公車「金門街」站，步行約 1 分', bring: '02-8687-3377', bringLabel: '急診專線',
    activity: '急診提醒｜門診採電話預約制；犬、貓、兔、鼠夜間急診來院前請先電話聯繫評估',
    quick: [['犬、貓、兔、鼠皆可'], ['來院前先電話聯繫', '門診電話預約'], ['24h ICU 住院']],
    photos: [{ src: liming1, caption: '院所外觀' }], photosTitle: '更多照片',
    km: 9.7, category: '24 小時動物醫院', thumb: limingThumb,
  },
}

/** A04 依直線距離排序 */
export const SPOT_LIST: Spot[] = Object.values(SPOTS).sort((a, b) => a.km - b.km)

/** A01 今天推薦去哪裡(4118:18 / 4118:30 / 4118:42) */
export const HOME_PICKS: { id: SpotId; badge: string; desc: string; event: string; photo: string }[] = [
  { id: 'daan', badge: '今日活動', desc: '小羊燈區每晚 17:00 亮燈，傍晚帶毛孩散步氣氛正好', event: '活動：臺北耶誕愛無限（至 1/1）亮燈 17:00–22:00', photo: daanCard },
  { id: 'huashan', badge: '即將登場', desc: '鄰近華山公園狗活動區，可先放電再逛市集', event: '活動：華山愛手創聖誕市集 12/24–12/27（華山劇場）', photo: huashanCard },
  { id: 'guting', badge: '今日活動', desc: '古亭狗活動區 703 ㎡、雙道門，毛孩可安心放電', event: '活動：公館聖誕季 12/5–12/31（臺北自來水園區）', photo: gutingCard },
]
export const HOME_DATE_LINE = '12/21（一）｜本週毛孩出遊活動'

/** 舊路徑 /a/05/<分類或店家> → 最接近的景點 */
const LEGACY: Record<string, SpotId> = { hospital: 'liming', shop: 'haoshimao', trail: 'guting', indoor: 'huashan', restaurant: 'rongjin' }
export const spotById = (id?: string): Spot | undefined =>
  id ? SPOTS[id as SpotId] ?? (LEGACY[id] ? SPOTS[LEGACY[id]] : undefined) : undefined
