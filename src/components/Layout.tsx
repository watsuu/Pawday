import type { CSSProperties, ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Icon, type IconName } from './Icon'
import { useApp } from '../store/AppData'

/** 狀態列(頁面上標上半部) */
function StatusBar() {
  return (
    <div className="status-bar text-label">
      <span>9:41</span>
      <span className="status-bar__icons">
        <Icon name="signal" size={16} />
        <Icon name="wifi" size={16} />
        <Icon name="battery" size={20} />
      </span>
    </div>
  )
}

/** 頁面上標 (390×92) */
export function PageHeader({ title, back = true, onBack, right, close }: {
  title: string; back?: boolean; onBack?: () => void; right?: ReactNode; close?: boolean | string
}) {
  const navigate = useNavigate()
  return (
    <header className="screen-header">
      <StatusBar />
      <div className="header-row">
        {back ? (
          <button className="icon-button" aria-label="返回" onClick={onBack ?? (() => navigate(-1))}>
            <Icon name="back" />
          </button>
        ) : <span />}
        <h1 className="header-row__title text-title-lg">{title}</h1>
        <span>
          {right ?? (close && (
            <button className="icon-button" aria-label="關閉" onClick={() => navigate(typeof close === 'string' ? close : '/')}>
              <Icon name="close" />
            </button>
          ))}
        </span>
      </div>
    </header>
  )
}

export type TabKey = 'plan' | 'ride' | 'help' | 'settings' | 'none'

/** 順序與連結照 Figma tab 元件:設定 → A02、協助 → B02、規劃 → A07、叫車 → C01 */
const TABS: { key: TabKey; label: string; to: string; icon: IconName }[] = [
  { key: 'settings', label: '設定', to: '/a/02', icon: 'settings' },
  { key: 'help', label: '協助', to: '/b/02', icon: 'help' },
  { key: 'plan', label: '規劃', to: '/a/07', icon: 'map' },
  { key: 'ride', label: '叫車', to: '/c/01', icon: 'car' },
]

/** tab (390×88):規劃 / 叫車 / 協助 / 設定 */
export function TabBar({ active }: { active: TabKey }) {
  return (
    <nav className="tab-bar" aria-label="主要導覽">
      {TABS.map((t) => (
        <NavLink key={t.key} to={t.to} className={`tab-bar__item text-tab ${active === t.key ? 'tab-bar__item--active' : ''}`}>
          <Icon name={t.icon} />
          {t.label}
        </NavLink>
      ))}
      <span className="home-indicator" />
    </nav>
  )
}

/** 一個 390×844 畫面:上標 + 內容 + 底部按鈕 + tab */
export function Screen({ title, back, onBack, headerRight, close, tab, footer, footerRow, flush, children, style }: {
  title: string
  back?: boolean
  /** 上標右側 X:true 回主頁,字串為指定路徑 */
  close?: boolean | string
  onBack?: () => void
  headerRight?: ReactNode
  tab?: TabKey
  footer?: ReactNode
  footerRow?: boolean
  flush?: boolean
  children: ReactNode
  style?: CSSProperties
}) {
  const { toast } = useApp()
  return (
    <div className="device" style={{ '--footer-offset': tab ? 'var(--size-tab)' : '0px', ...style } as CSSProperties}>
      <PageHeader title={title} back={back} onBack={onBack} right={headerRight} close={close} />
      <main className={`screen-body ${flush ? 'screen-body--flush' : ''}`}>{children}</main>
      {footer && <div className={`screen-footer ${footerRow ? 'screen-footer--row' : ''}`}>{footer}</div>}
      {tab ? <TabBar active={tab} /> : <span className="home-indicator home-indicator--floating" />}
      {toast && <div className="toast text-label" role="status">{toast}</div>}
    </div>
  )
}
