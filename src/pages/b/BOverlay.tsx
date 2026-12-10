import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

/** 置中 Overlay(Figma「Overlay / 附近休息地點」484:3880 的卡片樣式;A12 異常通知視窗亦沿用) */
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
