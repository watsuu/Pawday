import type { CSSProperties, ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Icon, type IconName } from './Icon'
import { useApp } from '../store/AppData'

/** 狀態列(頁面上標上半部) */
function StatusBar() {
  return <div className="status-bar text-label"><span>9:41</span></div>
}

/** 頁面上標 (390×92) */
export function PageHeader({ title, back = true, onBack, backFallback, right, close }: {
  title: string; back?: boolean; onBack?: () => void; backFallback?: string; right?: ReactNode; close?: boolean | string
}) {
  const navigate = useNavigate()
  /** 返回 = 回到實際走過的上一頁;直接開啟此頁(沒有上一頁)時才去 backFallback(預設主頁) */
  const goBack = () => ((window.history.state?.idx ?? 0) > 0 ? navigate(-1) : navigate(backFallback ?? '/'))
  return (
    <header className="screen-header">
      <StatusBar />
      <div className="header-row">
        {back ? (
          <button className="icon-button" aria-label="返回" onClick={onBack ?? goBack}>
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

export type TabKey = 'home' | 'help' | 'plan' | 'ride' | 'settings' | 'none'

/** 順序與連結照 Figma v3 tab 元件:主頁 → A01、協助 → B02、規劃 → A07、叫車 → C01、設定 → A17 */
const TABS: { key: TabKey; label: string; to: string; icon: IconName }[] = [
  { key: 'home', label: '主頁', to: '/', icon: 'home' },
  { key: 'help', label: '協助', to: '/b/02', icon: 'help' },
  { key: 'plan', label: '規劃', to: '/a/07', icon: 'map' },
  { key: 'ride', label: '叫車', to: '/c/01', icon: 'car' },
  { key: 'settings', label: '設定', to: '/a/17', icon: 'settings' },
]

/** tab (390×88):主頁 / 協助 / 規劃 / 叫車 / 設定 */
export function TabBar({ active }: { active: TabKey }) {
  return (
    <nav className="tab-bar" aria-label="主要導覽">
      {TABS.map((t) => (
        <NavLink key={t.key} to={t.to} end className={`tab-bar__item text-tab ${active === t.key ? 'tab-bar__item--active' : ''}`}>
          <Icon name={t.icon} />
          {t.label}
        </NavLink>
      ))}
      <span className="home-indicator" />
    </nav>
  )
}

/** 一個 390×844 畫面:上標 + 內容 + 底部按鈕 + tab */
export function Screen({ title, back, onBack, backFallback, headerRight, close, tab, footer, footerRow, flush, children, style }: {
  title: string
  back?: boolean
  /** 上標右側 X:true 回主頁,字串為指定路徑 */
  close?: boolean | string
  onBack?: () => void
  /** 沒有上一頁可回(直接開啟此頁)時,返回要去的流程上一步 */
  backFallback?: string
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
      <PageHeader title={title} back={back} onBack={onBack} backFallback={backFallback} right={headerRight} close={close} />
      <main className={`screen-body ${flush ? 'screen-body--flush' : ''}`}>{children}</main>
      {footer && <div className={`screen-footer ${footerRow ? 'screen-footer--row' : ''}`}>{footer}</div>}
      {tab ? <TabBar active={tab} /> : <span className="home-indicator home-indicator--floating" />}
      {toast && <div className="toast text-label" role="status">{toast}</div>}
    </div>
  )
}
