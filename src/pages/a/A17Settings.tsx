import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Icon, type IconName } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { log } from '../../research/logger'
import { loadSettings, saveSettings } from './settings'
import './new.css'

const SPECIES_LABEL: Record<string, string> = { 狗: '犬', 貓: '貓', 兔: '兔', 其他: '其他' }

function Row({ icon, title, desc, onClick }: { icon: IconName; title: string; desc: string; onClick: () => void }) {
  return (
    <button type="button" className="n-row" onClick={onClick}>
      <Icon name={icon} />
      <span className="n-row__body">
        <span className="n-row__title">{title}</span>
        <span className="n-row__desc">{desc}</span>
      </span>
      <span className="n-row__chev" aria-hidden>›</span>
    </button>
  )
}

/** A17 設定(2003:8171) */
export default function A17Settings() {
  const nav = useNavigate()
  const { data } = useApp()
  const pet = data.pet
  const [tripAlerts, setTripAlerts] = useState(() => loadSettings().tripAlerts)
  const petDesc = [SPECIES_LABEL[pet.species] ?? '', pet.size, pet.traits.join('、')].filter(Boolean).join('・')

  /** ‹ 與 ✕ 都回上一頁(直接開啟時回主頁) */
  const close = () => ((window.history.state?.idx ?? 0) > 0 ? nav(-1) : nav('/a/01'))
  const go = (row: string, to: string) => { log('settings_row_clicked', { row }); nav(to) }

  const toggle = () => {
    const on = !tripAlerts
    setTripAlerts(on)
    saveSettings({ tripAlerts: on })
    log('settings_toggle', { key: 'tripAlerts', on })
  }

  return (
    <Screen title="設定" tab="settings" backFallback="/a/01" headerRight={
      <button className="icon-button" aria-label="關閉" onClick={close}><Icon name="close" /></button>
    }>
      <div className="n-settings">
        <button type="button" className="n-pet-card" onClick={() => go('pet_card', '/a/02')}>
          <Icon name="paw" size={40} />
          <span className="n-pet-card__body">
            <span className="n-pet-card__name">{pet.name || '我的毛孩'}</span>
            {petDesc && <span className="n-pet-card__desc">{petDesc}</span>}
            <span className="n-pet-card__link">編輯寵物資料 ›</span>
          </span>
        </button>

        <h2 className="n-label">寵物與行程</h2>
        <div className="n-rows">
          <Row icon="paw" title="寵物資料設定" desc="物種、性格、健康注意事項" onClick={() => go('pet', '/a/02')} />
          <Row icon="calendar" title="我的行程" desc="即將出發與已儲存行程" onClick={() => go('trips', '/a/15')} />
          <Row icon="photo" title="我的出遊回憶" desc="回憶卡與年度外出回顧" onClick={() => { log('memories_opened', { from: 'settings' }); nav('/a/21') }} />
        </div>

        <h2 className="n-label">App 設定</h2>
        <div className="n-rows">
          <div className="n-row">
            <Icon name="bell" />
            <span className="n-row__body">
              <span className="n-row__title" id="trip-alerts-label">行程中異常通知</span>
              <span className="n-row__desc">每趟只提醒一次，可直接關閉</span>
            </span>
            <button type="button" role="switch" aria-checked={tripAlerts} aria-labelledby="trip-alerts-label" className="n-switch" onClick={toggle} />
          </div>
          <Row icon="help" title="重新觀看新手教學" desc="4 頁・可隨時跳過" onClick={() => go('tutorial', '/t/1')} />
        </div>
      </div>
    </Screen>
  )
}
