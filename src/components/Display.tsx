import type { ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

export function Section({ title, action, children }: { title?: ReactNode; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="section">
      {(title || action) && (
        <div className="section__head">
          {title && <h2 className="text-title-sm">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function Card({ children, onClick, selected, muted, style }: {
  children: ReactNode; onClick?: () => void; selected?: boolean; muted?: boolean; style?: React.CSSProperties
}) {
  const cls = `card ${onClick ? 'card--pressable' : ''} ${selected ? 'card--selected' : ''} ${muted ? 'card--muted' : ''}`
  return onClick
    ? <button type="button" className={cls} onClick={onClick} aria-pressed={selected} style={style}>{children}</button>
    : <div className={cls} style={style}>{children}</div>
}

/** List item(C07 等待過程中可以進行、B02 Meta) */
export function ListItem({ icon, title, meta, onClick, trailing = true }: {
  icon?: IconName; title: ReactNode; meta?: ReactNode; onClick?: () => void; trailing?: boolean
}) {
  return (
    <button type="button" className="list-item" onClick={onClick}>
      {icon && <span className="list-item__icon"><Icon name={icon} /></span>}
      <span className="list-item__body">
        <span className="text-label">{title}</span>
        {meta && <span className="text-body text-secondary">{meta}</span>}
      </span>
      {trailing && <Icon name="chevron-right" size={20} className="text-secondary" />}
    </button>
  )
}

export function InfoRows({ rows, total }: { rows: [ReactNode, ReactNode][]; total?: [ReactNode, ReactNode] }) {
  return (
    <div className="info-rows text-body">
      {rows.map(([k, v], i) => <div key={i} className="info-row"><span>{k}</span><span>{v}</span></div>)}
      {total && <div className="info-row info-row--total"><span>{total[0]}</span><span>{total[1]}</span></div>}
    </div>
  )
}

/** 資訊標籤(不可點) */
export function Tag({ children, accent, icon }: { children: ReactNode; accent?: boolean; icon?: IconName }) {
  return <span className={`tag text-label ${accent ? 'tag--accent' : ''}`}>{icon && <Icon name={icon} size={16} />}{children}</span>
}

/** 提醒欄 (174:1187, 358×64) */
export function Notice({ children, warning, icon = 'bell' }: { children: ReactNode; warning?: boolean; icon?: IconName }) {
  return (
    <div className={`notice text-body ${warning ? 'notice--warning' : ''}`}>
      <Icon name={icon} size={20} className={warning ? 'text-warning' : 'text-accent'} />
      <div>{children}</div>
    </div>
  )
}

/** 照片佔位(照片上傳區) */
export function Photo({ src, height = 160, width, label = '照片', radius }: {
  src?: string; height?: number; width?: number | string; label?: string; radius?: number
}) {
  return (
    <div className="photo text-label" style={{ height, width, backgroundImage: src ? `url(${src})` : undefined, borderRadius: radius }}>
      {!src && <span className="stack" style={{ alignItems: 'center' }}><Icon name="photo" />{label}</span>}
    </div>
  )
}

export function Divider() { return <hr className="divider" /> }
