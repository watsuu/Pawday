/**
 * B02 協助(第一層:問題分類 52:1197)→ B02-1/2/3 第二層(2003:8173–8175)→ B03 問題指引(52:1240、2004:11075–11083);
 * B02-4 寵物安撫(4081:13766)為安撫小卡,沒有具體問題列。文案取自 Figma v3「⑤ v3 緊急醫療」。
 */
import type { IconName } from '../../components/Icon'
import medicalKit from '../../assets/b/icon-medical-kit.svg'

export type ProblemId =
  | 'heatstroke' | 'ingestion' | 'injury'
  | 'lost' | 'panic' | 'water'
  | 'carsick' | 'weather' | 'aggression' | 'dogfight'

export interface Step { title: string; text: string }
export interface Problem {
  id: ProblemId
  /** B02-n 列文字、B03 標題、「你可能想找」連結文字 */
  title: string
  category: CategoryId
  steps: [Step, Step, Step]
  /** 「你可能想找：」兩個連結 */
  related: [ProblemId, ProblemId]
}

export type CategoryId = '1' | '2' | '3' | '4'
export interface Category {
  id: CategoryId; title: string; sub: string
  /** 專案 Icon,或 Figma 專用圖示(Icon/medical-kit)的檔案 */
  icon: IconName | { src: string }
  problems: ProblemId[]
}

/** B02 顯示順序 = 依嚴重程度由上到下(越往下越嚴重):寵物安撫 → 交通 → 走失 → 健康 */
export const CATEGORIES: Category[] = [
  { id: '4', title: '寵物安撫', sub: '焦慮、緊張、需要安靜', icon: 'heart', problems: [] },
  { id: '3', title: '交通與行程突發狀況', sub: '暈車、天候、狗狗衝突', icon: 'car', problems: ['carsick', 'weather', 'aggression', 'dogfight'] },
  { id: '2', title: '走失與安全意外', sub: '掙脫、受驚、落水', icon: 'pin', problems: ['lost', 'panic', 'water'] },
  { id: '1', title: '寵物健康與意外傷害', sub: '中暑、誤食、受傷', icon: { src: medicalKit }, problems: ['heatstroke', 'ingestion', 'injury'] },
]

export const PROBLEMS: Record<ProblemId, Problem> = {
  heatstroke: {
    id: 'heatstroke', title: '中暑・呼吸急促・脫水', category: '1', related: ['ingestion', 'injury'],
    steps: [
      { title: '步驟 1：立即移到陰涼通風處', text: '停止活動，避免繼續曝曬。' },
      { title: '步驟 2：降溫並少量補水', text: '用常溫水沾濕腹部與腳掌；清醒且能吞嚥才少量多次給水，不用冰水。' },
      { title: '步驟 3：儘速就醫', text: '呼吸急促、虛弱、嘔吐或意識異常時，立刻聯絡動物醫院，不要因暫時好轉而延誤。' },
    ],
  },
  ingestion: {
    id: 'ingestion', title: '誤食不明食物、植物或異物', category: '1', related: ['heatstroke', 'injury'],
    steps: [
      { title: '步驟 1：移開來源並保留樣本', text: '拿走剩餘物品，拍照或帶一份給獸醫辨認。' },
      { title: '步驟 2：不要自行催吐', text: '催吐可能讓傷害更大，是否催吐由獸醫判斷。' },
      { title: '步驟 3：立刻打電話給動物醫院', text: '說明誤食物、份量、時間與體重；出現抽搐、嘔吐、流口水請直接前往。' },
    ],
  },
  injury: {
    id: 'injury', title: '受傷、流血或扭傷', category: '1', related: ['heatstroke', 'ingestion'],
    steps: [
      { title: '步驟 1：安撫並限制活動', text: '牽好牽繩，避免奔跑跳躍；牠疼痛時可能咬人。' },
      { title: '步驟 2：加壓止血', text: '用乾淨紗布或毛巾持續按壓傷口，不要頻繁掀開查看。' },
      { title: '步驟 3：送醫檢查', text: '血流不止、傷口深、跛行或不敢著地，請儘速就醫。' },
    ],
  },
  lost: {
    id: 'lost', title: '掙脫牽繩走失', category: '2', related: ['panic', 'water'],
    steps: [
      { title: '步驟 1：原地呼喚，不要追趕', text: '追趕容易讓牠跑更遠，蹲低、用平常的語氣叫牠。' },
      { title: '步驟 2：擴大尋找並留下氣味', text: '請現場管理員協助，沿步道尋找，可放外出籠或毯子。' },
      { title: '步驟 3：通報與協尋', text: '準備照片與晶片號碼，通報當地動保單位並張貼協尋。' },
    ],
  },
  panic: {
    id: 'panic', title: '受驚嚇、暴衝或逃跑', category: '2', related: ['lost', 'water'],
    steps: [
      { title: '步驟 1：拉住牽繩、停下來', text: '確認胸背帶與項圈扣緊，遠離車道。' },
      { title: '步驟 2：離開刺激源', text: '移到安靜角落，降低音量與人潮。' },
      { title: '步驟 3：等牠冷靜再移動', text: '不要責罵或強抱；可用熟悉的零食或玩具轉移注意。' },
    ],
  },
  water: {
    id: 'water', title: '掉入水池或溪流', category: '2', related: ['lost', 'panic'],
    steps: [
      { title: '步驟 1：先確保自己安全', text: '不要貿然下水，利用牽繩、長桿或請人協助。' },
      { title: '步驟 2：上岸後保暖並檢查呼吸', text: '擦乾身體，注意是否嗆咳、呼吸費力。' },
      { title: '步驟 3：就醫檢查', text: '嗆水可能延後出現症狀，建議當天就醫。' },
    ],
  },
  carsick: {
    id: 'carsick', title: '車程中暈車、嘔吐或焦躁', category: '3', related: ['weather', 'aggression'],
    steps: [
      { title: '步驟 1：請駕駛找安全處停車', text: '讓車內通風，暫停移動。' },
      { title: '步驟 2：清理並讓牠休息', text: '保持外出籠穩固，少量給水，暫不餵食。' },
      { title: '步驟 3：持續異常就醫', text: '反覆嘔吐、精神不佳請聯絡動物醫院。' },
    ],
  },
  weather: {
    id: 'weather', title: '暴雨、颱風或高溫', category: '3', related: ['carsick', 'aggression'],
    steps: [
      { title: '步驟 1：就近找室內避雨或遮蔭', text: '參考替代路線中的避雨地點。' },
      { title: '步驟 2：調整行程', text: '取消戶外活動，盡快帶毛孩返家。' },
      { title: '步驟 3：注意體溫', text: '淋濕要擦乾保暖；高溫避免踩踏柏油路面。' },
    ],
  },
  aggression: {
    id: 'aggression', title: '攻擊行為、持續吠叫或嚴重緊張', category: '3', related: ['carsick', 'weather'],
    steps: [
      { title: '步驟 1：拉開距離', text: '縮短牽繩，帶牠遠離人群與其他動物。' },
      { title: '步驟 2：安撫情緒', text: '放慢動作、低聲說話，給牠安靜空間。' },
      { title: '步驟 3：提早結束行程', text: '若反覆發生，建議諮詢獸醫或訓練師。' },
    ],
  },
  dogfight: {
    id: 'dogfight', title: '和其他狗狗發生衝突', category: '3', related: ['carsick', 'weather'],
    steps: [
      { title: '步驟 1：安全分開，不要徒手拉架', text: '雙方飼主同時拉緊牽繩後退，可用背包或物品隔開。' },
      { title: '步驟 2：檢查傷口', text: '撥開毛髮檢查，咬傷表面小但可能很深；用清水沖洗並就醫。' },
      { title: '步驟 3：後續處理', text: '交換聯絡方式、拍照記錄，確認對方狂犬病疫苗紀錄，之後觀察牠的情緒。' },
    ],
  },
}

export const DEFAULT_PROBLEM: ProblemId = 'heatstroke'
export const isProblemId = (v: string | undefined): v is ProblemId => !!v && v in PROBLEMS
export const categoryOf = (id: string | undefined) => CATEGORIES.find((c) => c.id === id)
