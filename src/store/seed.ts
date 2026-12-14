/** 示範資料:文案取自 Figma 畫面文字圖層(A01、A14–A16、C06–C12 等) */
import type { AppData, Place } from './types'

export const CATEGORIES = ['公園綠地', '寵物餐廳', '河濱步道', '農場體驗', '寵物用品', '動物醫院'] as const

export const PLACES: Place[] = [
  { id: 'daan', name: '大安森林公園', category: '公園綠地', address: '台北市大安區新生南路二段 1 號', facilities: ['寵物可入園', '飲水台', '大草地', '廁所'], parking: '地下停車場,步行約 3 分鐘', bring: '牽繩、飲水瓶、拾便袋', rating: 4.2, review: '草地很大可以盡情跑,生態池旁人比較多,記得牽緊。', hours: '24 小時開放', distance: '1.4 km', x: 52, y: 40 },
  { id: 'huashan', name: '華山 1914 草原', category: '公園綠地', address: '台北市中正區八德路一段 1 號', facilities: ['寵物可入園', '草地', '咖啡廳'], parking: '華山停車場,步行約 2 分鐘', bring: '牽繩、野餐墊、拾便袋', rating: 4.4, review: '週末有市集,野餐很舒服。', hours: '09:30–21:00', distance: '2.3 km', x: 64, y: 22 },
  { id: 'dadaocheng', name: '大稻埕碼頭', category: '河濱步道', address: '台北市大同區民生西路底', facilities: ['自行車道', '河堤步道', '飲水台'], parking: '河濱停車場', bring: '牽繩、飲水瓶、擦腳毛巾', rating: 4.5, review: '河堤散步好舒服,傍晚最美。', hours: '24 小時開放', distance: '4.8 km', x: 22, y: 26 },
  { id: 'riverside', name: '大稻埕河濱公園', category: '河濱步道', address: '台北市大同區環河北路', facilities: ['寵物公園', '大草地'], parking: '河濱停車場', bring: '牽繩、飲水瓶', rating: 4.1, review: '有圍起來的狗狗運動區。', hours: '24 小時開放', distance: '5.0 km', x: 18, y: 36 },
  { id: 'farm', name: '月興里農場', category: '農場體驗', address: '新北市三芝區', facilities: ['大草地', '可放繩奔跑', '餐飲'], parking: '農場內停車場', bring: '牽繩、換洗毛巾、防蚊液', rating: 4.7, review: '草地超大,麻糬玩瘋了!', hours: '09:00–17:00', distance: '28 km', x: 12, y: 8 },
  { id: 'wangwang', name: '汪汪森林寵物餐廳', category: '寵物餐廳', address: '台北市大安區和平東路二段 96 巷', facilities: ['寵物餐點', '室內冷氣', '水碗', '戶外座位'], parking: '路邊停車格', bring: '牽繩、尿布墊', rating: 4.6, review: '店員會主動準備水碗。', hours: '11:00–21:00', distance: '0.6 km', x: 60, y: 56 },
  { id: 'cafe', name: '毛孩寵物友善咖啡', category: '寵物餐廳', address: '台北市大安區新生南路三段', facilities: ['寵物友善', '可內用'], parking: '路邊停車格', bring: '牽繩', rating: 4.3, review: '可以帶狗狗進室內,環境安靜。', hours: '10:00–19:00', distance: '0.9 km', x: 46, y: 60 },
  { id: 'shop', name: '好毛寵物用品', category: '寵物用品', address: '台北市大安區復興南路', facilities: ['寵物用品', '零食'], parking: '路邊停車格', bring: '牽繩', rating: 4.0, review: '零食種類很多。', hours: '10:00–22:00', distance: '1.4 km', x: 72, y: 48 },
  { id: 'hospital', name: '動物醫院', category: '動物醫院', address: '台北市大安區和平東路二段 118 號', facilities: ['24 小時急診', '犬・貓・兔', '地下停車場'], parking: '醫院地下 B1,可停 6 台', bring: '寵物健康手冊', rating: 4.2, review: '半夜也能看診,醫生很有耐心。', hours: '24 小時(夜間另收急診費)', distance: '1.2 km', x: 70, y: 66 },
]

export const SUGGESTED_STOPS = ['毛孩寵物友善咖啡', '好毛寵物用品', '華山 1914 草原', '大稻埕河濱公園', '汪汪森林寵物餐廳']

export const SHARED_TRIPS = [
  { id: 's1', title: '大安森林公園晨間散步', author: '麻糬媽', stops: ['家', '毛孩寵物友善咖啡', '大安森林公園'], duration: '約 3 小時', likes: 128 },
  { id: 's2', title: '華山草地野餐', author: '豆豆爸', stops: ['家', '好毛寵物用品', '華山 1914 草原'], duration: '約 4 小時', likes: 96 },
  { id: 's3', title: '河濱公園夕陽散步', author: 'Lucky 的家', stops: ['家', '大稻埕碼頭', '大稻埕河濱公園'], duration: '約 2 小時', likes: 74 },
]

export const CAR_TYPES = [
  { id: 'pet-s', name: '寵物友善專車・小型', desc: '適合小型犬貓・可放小型外出籠', eta: '約 3 分鐘', price: 360 },
  { id: 'pet-m', name: '寵物友善專車・中型', desc: '可放中型外出籠・後座防護墊', eta: '約 5 分鐘', price: 420 },
  { id: 'pet-l', name: '寵物友善專車・大型', desc: '休旅車・可放大型外出籠', eta: '約 8 分鐘', price: 520 },
  { id: 'taxi', name: '一般計程車(可載寵物)', desc: '需全程裝籠・依司機意願', eta: '約 4 分鐘', price: 300 },
]

export const seed = (): AppData => ({
  pet: { name: '麻糬', species: '狗', breed: '柴犬', size: '中型', traits: ['親人', '活潑'], health: '對雞肉過敏', photo: undefined },
  trips: [
    {
      // §D 受測預設:家 → 華山草原(3.4 km,會出現停靠點建議);可用 ?route=daan|huashan|guting 切換
      id: 't1', title: '華山草地野餐', date: '2026-11-29', departTime: '08:30', start: '家', end: '華山草原',
      stops: [], transport: '步行', status: 'upcoming',
      checklist: ['牽繩與項圈', '飲用水與折疊水碗', '拾便袋', '擦腳毛巾', '訓練零食', '寵物健康手冊'].map((label, i) => ({ label, done: i < 2 })),
    },
    {
      id: 't2', title: '大安森林公園晨間散步', date: '', departTime: '', start: '家', end: '大安森林公園',
      stops: [], transport: '步行', status: 'draft', checklist: [],
    },
  ],
  bookings: [],
  rides: [],
  memories: [
    { id: 'm3', tripTitle: '大安森林公園晨間散步', date: '2026-11-29', mood: '開心', rating: 5, tags: ['寵物開心'], text: '早上的草地很涼，麻糬跑了好幾圈。', photos: [], companion: '麻糬', summary: '路程 1.4 km・停留 2 小時' },
    { id: 'm2', tripTitle: '華山草地野餐', date: '2026-11-22', mood: '放鬆', rating: 4, tags: ['景點友善'], text: '野餐墊鋪在樹蔭下,麻糬睡了一下午。', photos: [], companion: '麻糬', summary: '路程 3.4 km・停留 2 小時' },
    { id: 'm1', tripTitle: '河濱公園散步', date: '2026-11-15', mood: '開心', rating: 5, tags: ['寵物開心'], text: '傍晚的河堤很涼,看到好多狗狗。', photos: [], companion: '麻糬', summary: '路程 2.8 km・停留 1 小時' },
  ],
  reports: [],
  favorites: [],
  activeTripId: 't1',
  rideDraft: null,
})
