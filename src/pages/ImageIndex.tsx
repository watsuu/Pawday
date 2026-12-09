import { Screen } from '../components/Layout'
import { Section } from '../components/Display'
import { SLOTS, img, isReplaced } from '../images/slots'

/** 圖片索引(#/images):檢查 src/images/ 每個索引是否已放新圖 */
export default function ImageIndex() {
  const folders = [...new Set(SLOTS.map((s) => s.folder))]
  const done = SLOTS.filter((s) => isReplaced(s.id)).length
  return (
    <Screen title="圖片索引" back={false}>
      <p className="text-body text-secondary">
        已替換 {done} / {SLOTS.length}。把圖片放進 <b>src/images/資料夾/</b>,檔名以索引開頭(例:A01-1.jpg)即可。
      </p>
      {folders.map((f) => (
        <Section key={f} title={f}>
          <div className="stack" style={{ gap: 10 }}>
            {SLOTS.filter((s) => s.folder === f).map((s) => {
              const src = img(s.id)
              const ok = isReplaced(s.id)
              return (
                <div key={s.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{
                    width: 72, height: 54, flexShrink: 0, borderRadius: 6, border: '1px solid var(--divider)',
                    background: src ? `#f3f4f6 url(${src}) center / cover no-repeat` : '#f3f4f6',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#9ea3ad',
                  }}>{!src && '目前無圖'}</span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                    <span className="text-body" style={{ fontWeight: 700 }}>
                      {s.id}{' '}
                      <span style={{ fontSize: 11, fontWeight: 500, padding: '1px 6px', borderRadius: 4, background: ok ? '#dcf2d3' : '#f3f4f6', color: ok ? '#2f7a1f' : '#6b7280' }}>
                        {ok ? '已替換' : '使用預設'}
                      </span>
                    </span>
                    <span className="text-body">{s.name}</span>
                    <span className="text-caption text-secondary">{s.kind}・{s.screens}・建議 {s.size}</span>
                  </span>
                </div>
              )
            })}
          </div>
        </Section>
      ))}
    </Screen>
  )
}
