import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

/** 置中 Overlay(Figma「Overlay / 撥打電話」307:2407、「Overlay / 附近休息地點」484:3880 的卡片樣式) */
export function BOverlay({ open, onClose, label, menu, children }: {
  open: boolean; onClose: () => void; label: string; menu?: boolean; children: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])
  if (!open) return null
  return createPortal(
    <div className="overlay overlay--center" onClick={onClose}>
      <div className={`b-overlay ${menu ? 'b-overlay--menu' : ''}`} role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body,
  )
}

/** Overlay / 撥打電話 (307:2407):選擇撥打對象 → B07 模擬通話 */
export const CALL_TARGETS = ['動物醫院（1.2 km）', '動物醫院（2.5 km）', '動物醫院（3.1 km）', '24 小時寵物急診專線']

export function CallOverlay({ open, onClose, onCall }: { open: boolean; onClose: () => void; onCall: (name: string) => void }) {
  return (
    <BOverlay open={open} onClose={onClose} label="撥打電話給" menu>
      <h2 className="b-overlay__title">撥打電話給</h2>
      {CALL_TARGETS.map((t) => (
        <button key={t} type="button" className="b-option" onClick={() => onCall(t)}>{t}</button>
      ))}
      <button type="button" className="b-option b-option--muted" onClick={onClose}>取消</button>
    </BOverlay>
  )
}
