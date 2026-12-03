import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { getSession } from './session'
import { getRoute, log, setRoute, startFlushing } from './logger'
import { screenOf } from './stages'

type ClarityFn = (...args: unknown[]) => void
const clarity = (...args: unknown[]) => {
  const fn = (window as unknown as { clarity?: ClarityFn }).clarity
  if (typeof fn === 'function') fn(...args)
}

/** 自動記錄:進出頁面(含停留秒數)、點擊、返回、tab 切換;並把 pid 綁到 Clarity */
export function ResearchTracker() {
  const { pathname } = useLocation()
  const enteredAt = useRef(0)

  // 換頁:上一頁的停留秒數 + 新頁進入
  useEffect(() => {
    if (!getSession()) { setRoute(pathname); return }
    const prev = getRoute()
    const now = performance.now()
    if (enteredAt.current) {
      log('page_leave', { to: pathname, seconds: +((now - enteredAt.current) / 1000).toFixed(1) })
    }
    const from = enteredAt.current ? prev : ''
    setRoute(pathname)
    enteredAt.current = now
    log('page_enter', { from })
    clarity('set', 'screen', screenOf(pathname))
  }, [pathname])

  // 啟動:Clarity 自訂使用者識別碼 + 開始送資料
  useEffect(() => {
    const s = getSession()
    if (!s) return
    clarity('identify', s.pid, s.sessionId)
    clarity('set', 'pid', s.pid)
    clarity('set', 'device', s.device)
    log('session_start', { url: location.href, width: innerWidth, height: innerHeight, ua: navigator.userAgent })

    const onPageHide = () => {
      log('page_leave', { to: '(關閉/離開網站)', seconds: +((performance.now() - enteredAt.current) / 1000).toFixed(1) })
    }
    // 點擊:記下被點的按鈕/連結/表單元件文字
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest('button, a, [role=option], [role=switch], input, textarea, label')
      if (!el) { log('click_blank', { x: e.clientX, y: e.clientY }); return }
      const label = (el.getAttribute('aria-label') || (el as HTMLElement).innerText || el.getAttribute('placeholder') || '').replace(/\s+/g, ' ').trim().slice(0, 60)
      if (el.closest('.tab-bar')) { log('tab_click', { tab: label, from: screenOf(getRoute()) }); return }
      if (el.getAttribute('aria-label') === '返回') { log('back_click', {}); return }
      if (el.getAttribute('aria-label') === '關閉') { log('close_click', {}); return }
      log('click', { target: label, kind: el.tagName.toLowerCase(), role: el.getAttribute('role') ?? undefined })
    }
    // 先掛自己的 pagehide,再讓 logger 掛送出(beacon),離站事件才會一起送出
    window.addEventListener('pagehide', onPageHide)
    document.addEventListener('click', onClick, true)
    startFlushing()
    return () => {
      window.removeEventListener('pagehide', onPageHide)
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  return null
}
