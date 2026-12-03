import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

/** 搜尋 / 輸入框 / 下拉式選單 / 開關 — 元件「搜尋」69:588 的各互動框變體 */

function Label({ children, htmlFor }: { children?: ReactNode; htmlFor?: string }) {
  if (!children) return null
  return <label htmlFor={htmlFor} className="text-title-sm">{children}</label>
}

export function TextField({ label, value, onChange, placeholder, icon, type = 'text', onFocus }: {
  label?: ReactNode; value: string; onChange: (v: string) => void; placeholder?: string; icon?: IconName; type?: string; onFocus?: () => void
}) {
  const id = useId()
  return (
    <div className="field">
      <Label htmlFor={id}>{label}</Label>
      <div className="field__control text-body">
        {icon && <Icon name={icon} size={18} />}
        <input id={id} type={type} value={value} placeholder={placeholder} onFocus={onFocus} onChange={(e) => onChange(e.target.value)} />
        {value && (
          <button type="button" className="icon-button" style={{ width: 28, height: 28 }} aria-label="清除" onClick={() => onChange('')}>
            <Icon name="close" size={16} />
          </button>
        )}
      </div>
    </div>
  )
}

/** 搜尋框:左側搜尋 icon + 右側主色黃圓形搜尋鈕 */
export function SearchField({ onSubmit, ...props }: {
  value: string; onChange: (v: string) => void; placeholder?: string; label?: ReactNode; onSubmit?: () => void
}) {
  return (
    <div className="search">
      <div className="grow"><TextField icon="search" {...props} /></div>
      <button type="button" className="search__go" aria-label="搜尋" onClick={onSubmit}><Icon name="search" size={23} /></button>
    </div>
  )
}

export function TextArea({ label, value, onChange, placeholder, max = 200 }: {
  label?: ReactNode; value: string; onChange: (v: string) => void; placeholder?: string; max?: number
}) {
  const id = useId()
  return (
    <div className="field">
      <Label htmlFor={id}>{label}</Label>
      <textarea id={id} className="text-body" value={value} maxLength={max} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      <span className="field__count text-label text-secondary">{value.length} / {max}</span>
    </div>
  )
}

/** 下拉選單(展開/收合 + 選項) */
export function Select<T extends string>({ label, value, options, onChange, placeholder = '請選擇', icon, renderOption }: {
  label?: ReactNode; value: T | ''; options: readonly T[]; onChange: (v: T) => void; placeholder?: string; icon?: IconName
  renderOption?: (o: T) => ReactNode
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])
  return (
    <div className="field select" ref={ref}>
      <Label>{label}</Label>
      <div style={{ position: 'relative' }}>
        <button type="button" className="field__control field__control--filled text-body" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}>
          {icon && <Icon name={icon} size={20} className="text-secondary" />}
          <span className={`select__value ${value ? '' : 'select__value--placeholder'}`}>{value ? (renderOption ? renderOption(value) : value) : placeholder}</span>
          <Icon name="chevron-down" size={20} />
        </button>
        {open && (
          <div className="select__menu" role="listbox">
            {options.map((o) => (
              <button key={o} type="button" role="option" aria-selected={o === value}
                className={`select__option text-body ${o === value ? 'select__option--selected' : ''}`}
                onClick={() => { onChange(o); setOpen(false) }}>
                {renderOption ? renderOption(o) : o}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** 開關列 */
export function SwitchRow({ label, desc, checked, onChange, icon }: {
  label: string; desc?: string; checked: boolean; onChange: (v: boolean) => void; icon?: IconName
}) {
  return (
    <div className="field__control field__control--filled" style={{ height: 'auto', minHeight: 'var(--size-field)', padding: '8px 15px 8px 16px' }}>
      {icon && <Icon name={icon} size={20} className="text-secondary" />}
      <div className="grow">
        <div className="text-label">{label}</div>
        {desc && <div className="text-body text-secondary" style={{ fontSize: 12, lineHeight: '18px' }}>{desc}</div>}
      </div>
      <button type="button" role="switch" aria-checked={checked} aria-label={label} className="switch" onClick={() => onChange(!checked)} />
    </div>
  )
}

/** 數量 (人數 / 寵物數量) */
export function Stepper({ label, value, onChange, min = 0, max = 10, unit }: {
  label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; unit?: string
}) {
  return (
    <div className="field__control">
      <span className="text-label">{label}</span>
      <div className="stepper">
        <button type="button" aria-label={`減少${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}><Icon name="minus" size={16} /></button>
        <span className="text-title-sm" style={{ minWidth: 40, textAlign: 'center' }}>{value}{unit}</span>
        <button type="button" aria-label={`增加${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}><Icon name="plus" size={16} /></button>
      </div>
    </div>
  )
}
