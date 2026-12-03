import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

/** 大按鈕 (358×56) / 小按鈕 (54×34) — 元件 65:216、69:391、71:854 */
export type ButtonVariant = 'primary' | 'outline' | 'dark' | 'outline-dark' | 'warning' | 'ghost'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: 'lg' | 'sm'
  icon?: IconName
  selected?: boolean
  children: ReactNode
}

export function Button({ variant = 'primary', size = 'lg', icon, selected, className = '', children, ...rest }: Props) {
  return (
    <button
      type="button"
      className={`btn btn--${size} btn--${variant} ${icon ? 'btn--has-icon' : ''} ${selected ? 'btn--selected' : ''} text-label ${className}`}
      {...rest}
    >
      {icon && <Icon name={icon} size={size === 'lg' ? 20 : 26} />}
      {children}
    </button>
  )
}

/** 可切換的小按鈕(已選 = 實色黃、未選 = 框線) */
export function Chip({ selected, onClick, icon, children }: {
  selected: boolean; onClick: () => void; icon?: IconName; children: ReactNode
}) {
  return (
    <Button size="sm" variant={selected ? 'primary' : 'outline'} aria-pressed={selected} icon={icon} onClick={onClick}>
      {children}
    </Button>
  )
}

function ChipRow({ columns, children }: { columns?: number; children: ReactNode }) {
  return (
    <div className={`chip-group ${columns ? 'chip-group--grid' : ''}`} style={columns ? ({ '--cols': columns } as CSSProperties) : undefined}>
      {children}
    </div>
  )
}

/** 單選小按鈕組 */
export function ChipSelect<T extends string>({ options, value, onChange, columns }: {
  options: readonly T[]; value: T | ''; onChange: (v: T) => void; columns?: number
}) {
  return (
    <ChipRow columns={columns}>
      {options.map((o) => <Chip key={o} selected={value === o} onClick={() => onChange(o)}>{o}</Chip>)}
    </ChipRow>
  )
}

/** 多選小按鈕組 */
export function ChipMulti<T extends string>({ options, values, onChange, columns }: {
  options: readonly T[]; values: T[]; onChange: (v: T[]) => void; columns?: number
}) {
  const toggle = (o: T) => onChange(values.includes(o) ? values.filter((v) => v !== o) : [...values, o])
  return (
    <ChipRow columns={columns}>
      {options.map((o) => <Chip key={o} selected={values.includes(o)} onClick={() => toggle(o)}>{o}</Chip>)}
    </ChipRow>
  )
}
