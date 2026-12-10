/**
 * 新手教學(T01–T04)旗標與自動導向。
 * localStorage `pawday:tutorial-seen` = '1' 表示已看過或已跳過。
 */
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const KEY = 'pawday:tutorial-seen'

export function tutorialSeen(): boolean {
  try { return localStorage.getItem(KEY) === '1' } catch { return true }
}

export function markTutorialSeen() {
  try { localStorage.setItem(KEY, '1') } catch { /* 無痕模式 */ }
}

let redirected = false

/**
 * 掛在主頁(`/`)上:尚未看過教學時,本次載入只導向 `/t/1` 一次。
 * 例:`<TutorialGate />` 放在 A01Home 的回傳 JSX 任意位置(不渲染任何東西)。
 */
export function TutorialGate() {
  const nav = useNavigate()
  const { pathname } = useLocation()
  useEffect(() => {
    if (redirected || pathname !== '/' || tutorialSeen()) return
    redirected = true
    nav('/t/1')
  }, [nav, pathname])
  return null
}
