import { Screen } from '../../components/Layout'

/** A17 設定(2003:8171)— 暫置頁,內容由 v3 更新補上 */
export default function A17Settings() {
  return (
    <Screen title="設定" back={false} tab="settings">
      <p className="text-body text-secondary">設定頁面</p>
    </Screen>
  )
}
