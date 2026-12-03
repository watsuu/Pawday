/**
 * Icon — Figma「Icon 總覽」(52:4) 匯出的 SVG,位於 src/assets/icons/<key>.svg,
 * 線條色已改為 currentColor,顏色跟隨文字色。
 * 星等、核取方塊、單選、開關在 Figma 是狀態元件,於 Pickers / Fields 以 CSS 繪製。
 * 少數 Figma 未提供的圖示(模擬通話與狀態列)仍用 lucide。
 */
import { Grid3x3, Mic, MicOff, Minus, PhoneOff, Signal, Star, Volume2, Wifi, BatteryFull, type LucideIcon } from 'lucide-react'

const raw = import.meta.glob('../assets/icons/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const figma: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([path, svg]) => [path.split('/').pop()!.replace('.svg', ''), svg]),
)

const extra = {
  minus: Minus, mic: Mic, 'mic-off': MicOff, speaker: Volume2, keypad: Grid3x3, 'phone-off': PhoneOff,
  wifi: Wifi, battery: BatteryFull, signal: Signal, star: Star,
} satisfies Record<string, LucideIcon>

export type FigmaIconName =
  | 'back' | 'chevron-down' | 'chevron-right' | 'close' | 'home' | 'settings' | 'help' | 'map' | 'car'
  | 'navigation' | 'route' | 'pin' | 'search' | 'share' | 'link' | 'heart' | 'photo' | 'upload' | 'plus'
  | 'check' | 'phone' | 'alert' | 'hospital' | 'bell' | 'clock' | 'calendar' | 'weather' | 'paw'
  | 'checklist' | 'edit' | 'payment' | 'user'
export type IconName = FigmaIconName | keyof typeof extra

export function Icon({ name, size = 24, filled = false, className }: {
  name: IconName; size?: number; filled?: boolean; className?: string
}) {
  if (name in extra) {
    const C = extra[name as keyof typeof extra]
    return <C size={size} strokeWidth={1.75} fill={filled ? 'currentColor' : 'none'} className={className} aria-hidden />
  }
  const svg = figma[name]
  return (
    <span
      className={`icon ${className ?? ''}`}
      style={{ width: size, height: size }}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
