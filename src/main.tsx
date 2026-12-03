import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/typography.css'
import './styles/base.css'
import './styles/components.css'
import App from './App'
import { initSession } from './research/session'

// 遠端測試:解析 ?pid=,新受測者會清空原型資料(需在讀取 localStorage 前執行)
initSession()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
