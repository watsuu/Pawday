/**
 * Icon — 對應 Figma「Icon 總覽」(52:4) 的 key(Icon/back、Icon/pin…)。
 * ⚠ 暫用 lucide-react 相近圖示:Figma MCP 額度用完,尚無法匯出原始 SVG。
 *   額度恢復後把 Figma 匯出的 SVG 放進 src/assets/icons 並替換此對照表即可,呼叫端不用改。
 */
import {
  AlertTriangle, ArrowLeft, Bell, CalendarDays, Car, Check, SquareCheck, ListChecks, ChevronDown,
  ChevronRight, Clock, X, Pencil, Heart, LifeBuoy, House, Link, Map, Navigation, PawPrint, CreditCard,
  Phone, Image, MapPin, Plus, CircleDot, Route, Search, Settings, Share2, Star, Upload, User, CloudSun,
  Hospital, Minus, Mic, MicOff, Volume2, Grid3x3, PhoneOff, Wifi, BatteryFull, Signal,
  type LucideIcon,
} from 'lucide-react'

const icons = {
  alert: AlertTriangle, back: ArrowLeft, bell: Bell, calendar: CalendarDays, car: Car, check: Check,
  checkbox: SquareCheck, checklist: ListChecks, 'chevron-down': ChevronDown, 'chevron-right': ChevronRight,
  clock: Clock, close: X, edit: Pencil, heart: Heart, help: LifeBuoy, home: House, link: Link, map: Map,
  navigation: Navigation, paw: PawPrint, payment: CreditCard, phone: Phone, photo: Image, pin: MapPin,
  plus: Plus, radio: CircleDot, route: Route, search: Search, settings: Settings, share: Share2, star: Star,
  upload: Upload, user: User, weather: CloudSun, hospital: Hospital,
  // 以下非 Figma icon 集,僅用於模擬通話/狀態列
  minus: Minus, mic: Mic, 'mic-off': MicOff, speaker: Volume2, keypad: Grid3x3, 'phone-off': PhoneOff,
  wifi: Wifi, battery: BatteryFull, signal: Signal,
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof icons

export function Icon({ name, size = 24, filled = false, className }: {
  name: IconName; size?: number; filled?: boolean; className?: string
}) {
  const C = icons[name]
  return <C size={size} strokeWidth={1.75} fill={filled ? 'currentColor' : 'none'} className={className} aria-hidden />
}
