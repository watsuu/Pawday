/**
 * 圖片索引與替換機制
 * ------------------------------------------------------------
 * 組員只要把圖片放進 src/images/ 底下對應的資料夾,檔名以「索引編號」開頭
 * (例:`A01-1.jpg`、`A01-1 月興里農場.jpg`、`PL-03_大稻埕.webp` 都可以),
 * 畫面就會自動改用新圖;沒放的索引會沿用目前的圖片。
 *
 * - 支援格式:jpg / jpeg / png / webp / avif / gif / svg
 * - 以底線開頭的資料夾(例:`_目前圖片/`)只是參考用,不會被讀取
 * - 開 #/images 可以在瀏覽器檢查每個索引是否已替換
 */
import farmImg from '../assets/a/popular-farm.jpg'
import daanImg from '../assets/a/place-daan.jpg'
import mapImg from '../assets/a/map-taipei.png'
import cloudIcon from '../assets/a/weather-cloud.svg'
import b01IconBg from '../assets/b/b01-icon-bg.svg'
import b04p1 from '../assets/b/b04-photo-1.png'
import b04p2 from '../assets/b/b04-photo-2.jpg'
import b04p3 from '../assets/b/b04-photo-3.png'
import b05h1 from '../assets/b/b05-hospital-1.png'
import b05h2 from '../assets/b/b05-hospital-2.png'
import b05h3 from '../assets/b/b05-hospital-3.png'
import driverAvatar from '../assets/c/driver-avatar.svg'
import driverCar from '../assets/c/driver-car.svg'

export type Slot = {
  id: string
  folder: string
  name: string
  /** 出現在哪些畫面 */
  screens: string
  /** 畫面上的顯示尺寸(CSS px) */
  display: string
  /** 建議交付尺寸(約 3 倍) */
  size: string
  kind: '照片' | '地圖' | '插圖' | '圖示'
  note?: string
  /** 沒放新圖時使用的圖;undefined 代表目前是程式畫的 / 純色佔位 */
  fallback?: string
}

export const SLOTS: Slot[] = [
  // 01 首頁熱門地點
  { id: 'A01-1', folder: '01-首頁熱門地點', name: '熱門地點卡:月興里農場', screens: 'A01', display: '300×220', size: '900×660', kind: '照片', note: '有寵物在畫面中更好;卡片下方會疊白字,下緣不要太亮', fallback: farmImg },
  { id: 'A01-2', folder: '01-首頁熱門地點', name: '熱門地點卡:大稻埕碼頭', screens: 'A01', display: '300×220', size: '900×660', kind: '照片', note: '目前是 A01-1 的裁切', fallback: farmImg },
  { id: 'A01-3', folder: '01-首頁熱門地點', name: '熱門地點卡:汪汪森林寵物餐廳', screens: 'A01', display: '300×220', size: '900×660', kind: '照片', note: '目前是 A01-1 的裁切', fallback: farmImg },

  // 02 分享行程縮圖
  { id: 'A03-1', folder: '02-分享行程縮圖', name: '行程卡:大安森林公園晨間散步', screens: 'A03', display: '117×109', size: '351×327', kind: '照片', note: '目前是灰色 icon 佔位' },
  { id: 'A03-2', folder: '02-分享行程縮圖', name: '行程卡:華山草地野餐', screens: 'A03', display: '117×109', size: '351×327', kind: '照片', note: '目前是灰色 icon 佔位' },
  { id: 'A03-3', folder: '02-分享行程縮圖', name: '行程卡:河濱公園夕陽散步', screens: 'A03', display: '117×109', size: '351×327', kind: '照片', note: '目前是灰色 icon 佔位' },

  // 03 景點照片(A05 目的地資訊)
  { id: 'PL-01', folder: '03-景點照片', name: '大安森林公園', screens: 'A05', display: '358×160', size: '1080×480', kind: '照片', note: '目前圖源 Wikimedia Commons(會顯示出處標示)', fallback: daanImg },
  { id: 'PL-02', folder: '03-景點照片', name: '華山 1914 草原', screens: 'A05', display: '358×160', size: '1080×480', kind: '照片', note: '目前是灰色佔位' },
  { id: 'PL-03', folder: '03-景點照片', name: '大稻埕碼頭', screens: 'A05', display: '358×160', size: '1080×480', kind: '照片', note: '目前是灰色佔位' },
  { id: 'PL-04', folder: '03-景點照片', name: '大稻埕河濱公園', screens: 'A05', display: '358×160', size: '1080×480', kind: '照片', note: '目前是灰色佔位' },
  { id: 'PL-05', folder: '03-景點照片', name: '月興里農場', screens: 'A05', display: '358×160', size: '1080×480', kind: '照片', note: '目前是灰色佔位' },
  { id: 'PL-06', folder: '03-景點照片', name: '汪汪森林寵物餐廳', screens: 'A05', display: '358×160', size: '1080×480', kind: '照片', note: '目前是灰色佔位' },
  { id: 'PL-07', folder: '03-景點照片', name: '毛孩寵物友善咖啡', screens: 'A05', display: '358×160', size: '1080×480', kind: '照片', note: '目前是灰色佔位' },
  { id: 'PL-08', folder: '03-景點照片', name: '好毛寵物用品', screens: 'A05', display: '358×160', size: '1080×480', kind: '照片', note: '目前是灰色佔位' },
  { id: 'PL-09', folder: '03-景點照片', name: '動物醫院', screens: 'A05', display: '358×160', size: '1080×480', kind: '照片', note: '目前是灰色佔位' },

  // 04 回憶照片
  { id: 'A16-0', folder: '04-回憶照片', name: '回憶卡預設照片(使用者沒上傳時)', screens: 'A16', display: '358×190', size: '1080×570', kind: '照片', note: '目前借用大安森林公園照片', fallback: daanImg },
  { id: 'A16-1', folder: '04-回憶照片', name: '示範回憶:華山草地野餐', screens: 'A16(主圖+其他回憶縮圖)', display: '358×190/40×40', size: '1080×570', kind: '照片', note: '縮圖會從中央裁成正方形' },
  { id: 'A16-2', folder: '04-回憶照片', name: '示範回憶:河濱公園散步', screens: 'A16(主圖+其他回憶縮圖)', display: '358×190/40×40', size: '1080×570', kind: '照片', note: '縮圖會從中央裁成正方形' },

  // 05 地圖
  { id: 'MAP-1', folder: '05-地圖底圖', name: '地圖底圖(三條流程共用)', screens: 'A07、A08、A09、A10、A12、B01、C02、C07、C09', display: '560×560 可拖曳', size: '1920×1920(正方形)', kind: '地圖', note: '目前是 Google 地圖截圖,建議換成自繪或有授權的底圖;圖釘位置是固定座標,不會跟著地理位置' , fallback: mapImg },

  // 06 行程中回報
  { id: 'B04-1', folder: '06-狀況回報範例照片', name: '回報範例照片 1', screens: 'B04', display: '76×76', size: '228×228', kind: '照片', note: '按「新增照片」時依序放入(模擬上傳);建議寵物近照', fallback: b04p1 },
  { id: 'B04-2', folder: '06-狀況回報範例照片', name: '回報範例照片 2', screens: 'B04', display: '76×76', size: '228×228', kind: '照片', fallback: b04p2 },
  { id: 'B04-3', folder: '06-狀況回報範例照片', name: '回報範例照片 3', screens: 'B04', display: '76×76', size: '228×228', kind: '照片', fallback: b04p3 },

  // 07 動物醫院
  { id: 'B05-1', folder: '07-動物醫院', name: '附近醫院卡 1(1.2 km)', screens: 'B05', display: '117×109', size: '351×327', kind: '照片', note: '目前是醫院插圖', fallback: b05h1 },
  { id: 'B05-2', folder: '07-動物醫院', name: '附近醫院卡 2(2.5 km)', screens: 'B05', display: '117×109', size: '351×327', kind: '照片', fallback: b05h2 },
  { id: 'B05-3', folder: '07-動物醫院', name: '附近醫院卡 3(3.1 km)', screens: 'B05', display: '117×109', size: '351×327', kind: '照片', fallback: b05h3 },
  { id: 'B08-1', folder: '07-動物醫院', name: '醫院資訊主圖', screens: 'B08', display: '358×160', size: '1080×480', kind: '照片', note: '目前是程式畫的醫院插圖' },
  { id: 'B07-1', folder: '07-動物醫院', name: '通話對象頭像', screens: 'B07', display: '112×112 圓形', size: '336×336', kind: '照片', note: '目前是「醫院」文字圓圈;會裁成圓形' },

  // 08 叫車司機
  { id: 'DRV-1', folder: '08-叫車司機', name: '司機大頭貼', screens: 'C08、C10 等司機資訊卡', display: '68×68 圓形', size: '204×204', kind: '照片', note: '目前是灰色人形佔位', fallback: driverAvatar },
  { id: 'DRV-2', folder: '08-叫車司機', name: '車輛照片(白色 Toyota Sienna)', screens: 'C08、C10 等司機資訊卡', display: '96×60', size: '288×180', kind: '照片', note: '目前是灰色車子佔位', fallback: driverCar },

  // 09 安撫小卡插圖
  { id: 'C11-1', folder: '09-安撫小卡插圖', name: '輕聲說話,保持平靜', screens: 'C11', display: '280×210', size: '840×630', kind: '插圖', note: '目前是程式拼的狗狗插圖;建議透明背景 PNG 或 SVG' },
  { id: 'C11-2', folder: '09-安撫小卡插圖', name: '給熟悉的毯子或玩具', screens: 'C11', display: '280×210', size: '840×630', kind: '插圖', note: '建議透明背景 PNG 或 SVG' },
  { id: 'C11-3', folder: '09-安撫小卡插圖', name: '小份量零食轉移注意', screens: 'C11', display: '280×210', size: '840×630', kind: '插圖', note: '建議透明背景 PNG 或 SVG' },

  // 10 圖示
  { id: 'WX-1', folder: '10-小圖示', name: '天氣圖示(多雲)', screens: 'A01、B06', display: '17.5×14.5', size: 'SVG', kind: '圖示', fallback: cloudIcon },
  { id: 'B01-1', folder: '10-小圖示', name: '異常通知 icon 底圖', screens: 'B01', display: '56×56', size: 'SVG', kind: '圖示', note: '上面會再疊一個警示 icon', fallback: b01IconBg },
]

const files = import.meta.glob<string>(
  ['./**/*.{png,jpg,jpeg,webp,avif,gif,svg,PNG,JPG,JPEG,WEBP,AVIF,GIF,SVG}', '!./**/_*/**'],
  { eager: true, import: 'default' },
)

/** 索引 → 組員放入的新圖 */
const overrides: Record<string, string> = {}
const ids = [...SLOTS.map((s) => s.id)].sort((a, b) => b.length - a.length)
for (const [path, url] of Object.entries(files)) {
  const file = path.split('/').pop()!.toUpperCase()
  const id = ids.find((i) => file.startsWith(i) && !/[A-Z0-9]/.test(file.charAt(i.length)))
  if (id && !overrides[id]) overrides[id] = url
}

const byId = Object.fromEntries(SLOTS.map((s) => [s.id, s]))

/** 組員放的新圖(沒放就是 undefined) */
export const custom = (id: string): string | undefined => overrides[id]
/** 新圖優先,沒放就用目前的圖 */
export const img = (id: string): string | undefined => overrides[id] ?? byId[id]?.fallback
export const isReplaced = (id: string) => id in overrides

/** 景點 id → 索引 */
export const PLACE_SLOT: Record<string, string> = {
  daan: 'PL-01', huashan: 'PL-02', dadaocheng: 'PL-03', riverside: 'PL-04', farm: 'PL-05',
  wangwang: 'PL-06', cafe: 'PL-07', shop: 'PL-08', hospital: 'PL-09',
}
