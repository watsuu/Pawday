import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

function useEsc(onClose: () => void) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])
}

/** 底部抽屜(下拉選單 / 附近休息地點等 Overlay) */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title?: string; children: ReactNode }) {
  useEsc(onClose)
  if (!open) return null
  return createPortal(
    <div className="overlay" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <span className="sheet__grabber" />
        {title && <h2 className="text-title-md">{title}</h2>}
        {children}
      </div>
    </div>,
    document.body,
  )
}

/** 置中對話框(Overlay / 撥打電話 307:2407) */
export function Dialog({ open, onClose, title, children }: { open: boolean; onClose: () => void; title?: string; children: ReactNode }) {
  useEsc(onClose)
  if (!open) return null
  return createPortal(
    <div className="overlay overlay--center" onClick={onClose}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        {title && <h2 className="text-title-md">{title}</h2>}
        {children}
      </div>
    </div>,
    document.body,
  )
}
