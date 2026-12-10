import type { ReactNode } from 'react'
import { Icon } from '../../components/Icon'
import type { PlaceView } from '../a/places'

/**
 * A05 目的地資訊版型 (223:1851 v3):名稱/地址/設備 → 動作 → 照片 → 營業時間 → 停車/攜帶
 * → 環境與特色 → 更多照片(左右滑) → 飼主評價 → 結尾動作。資料見 a/places.ts。
 */
export function PlaceInfo({ place, actions, end }: { place: PlaceView; actions?: ReactNode; end?: ReactNode }) {
  return (
    <div className="stack a-place" style={{ gap: 16 }}>
      <div className="stack" style={{ gap: 4 }}>
        <h2 className="a-place__name">{place.name}</h2>
        <span className="a-place__addr">{place.address}</span>
        <span className="a-place__fac">{place.facilities}</span>
      </div>
      {actions && <div className="a-chips" style={{ gap: 12 }}>{actions}</div>}
      <div className="a-place-photo" role="img" aria-label={`${place.name}照片`} style={place.hero ? { backgroundImage: `url(${place.hero})` } : undefined} />
      <div className="a-hours"><Icon name="clock" size={16} />{place.hours}</div>
      <div className="a-info-box">
        <div><b>停車場</b><span>{place.parking}</span></div>
        <div><b>建議攜帶</b><span>{place.bring}</span></div>
      </div>
      <section className="stack" style={{ gap: 8 }}>
        <h3 className="a-h15">環境與特色</h3>
        <div className="a-tags">{place.tags.map((t) => <span key={t} className="a-feature">{t}</span>)}</div>
        <p className="a-place__note">{place.tagNote}</p>
      </section>
      {place.photos.length > 0 && (
        <section className="stack" style={{ gap: 8 }}>
          <h3 className="a-h15">更多照片（左右滑動）</h3>
          <div className="a-carousel" role="list">
            {place.photos.map((p) => (
              <figure key={p.caption} className="a-carousel__item" role="listitem">
                <img src={p.src} alt={p.caption} width={150} height={112} loading="lazy" />
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      <section className="stack" style={{ gap: 8 }}>
        <h3 className="a-h15">飼主評價 ★ {place.rating.toFixed(1)}（示意）</h3>
        {place.reviews.map((r) => <p key={r} className="a-review-box">「{r}」</p>)}
      </section>
      {end}
    </div>
  )
}
