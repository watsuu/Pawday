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
export function PageHeader({ title, back = true, onBack, right }: {
  title: string; back?: boolean; onBack?: () => void; right?: ReactNode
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
        <h1 className="header-row__title text-title-md">{title}</h1>
        <span>{right}</span>
      </div>
    </header>
  )
}

export type TabKey = 'plan' | 'ride' | 'help' | 'settings'

const TABS: { key: TabKey; label: string; to: string; icon: IconName }[] = [
  { key: 'plan', label: '規劃', to: '/', icon: 'route' },
  { key: 'ride', label: '叫車', to: '/c/01', icon: 'car' },
  { key: 'help', label: '協助', to: '/b/02', icon: 'help' },
  { key: 'settings', label: '設定', to: '/a/02', icon: 'settings' },
]

/** tab (390×88):規劃 / 叫車 / 協助 / 設定 */
export function TabBar({ active }: { active: TabKey }) {
  return (
    <nav className="tab-bar" aria-label="主要導覽">
      {TABS.map((t) => (
        <NavLink key={t.key} to={t.to} className={`tab-bar__item text-label ${active === t.key ? 'tab-bar__item--active' : ''}`}>
          <span className="tab-bar__icon"><Icon name={t.icon} /></span>
          {t.label}
        </NavLink>
      ))}
      <span className="home-indicator" />
    </nav>
  )
}

/** 一個 390×844 畫面:上標 + 內容 + 底部按鈕 + tab */
export function Screen({ title, back, onBack, headerRight, tab, footer, footerRow, flush, children, style }: {
  title: string
  back?: boolean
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
      <PageHeader title={title} back={back} onBack={onBack} right={headerRight} />
      <main className={`screen-body ${flush ? 'screen-body--flush' : ''}`}>{children}</main>
      {footer && <div className={`screen-footer ${footerRow ? 'screen-footer--row' : ''}`}>{footer}</div>}
      {tab ? <TabBar active={tab} /> : <span className="home-indicator home-indicator--floating" />}
      {toast && <div className="toast text-label" role="status">{toast}</div>}
    </div>
  )
}
