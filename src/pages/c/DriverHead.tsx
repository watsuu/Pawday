import { Icon } from '../../components/Icon'

/** 司機資訊(C08、C10 共用) */
export function DriverHead() {
  return (
    <div className="row" style={{ gap: 12 }}>
      <span style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--feedback-background)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="user" size={28} className="text-secondary" />
      </span>
      <div className="stack" style={{ gap: 0 }}>
        <span className="text-title-sm">陳志明 司機</span>
        <span className="text-label text-accent">✓ 寵物友善認證司機</span>
        <span className="text-body text-secondary">★ 4.9・已完成 328 趟・服務寵物 152 次</span>
      </div>
    </div>
  )
}
