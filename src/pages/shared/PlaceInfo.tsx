import type { ReactNode } from 'react'
import { Icon } from '../../components/Icon'
import type { Spot } from '../a/spots'

const QUICK_LABELS = ['適合', '規則', '設施'] as const

/**
 * A05 景點專屬頁版型(Figma ⑱ 4129:12788):名稱/地址/標語 → 動作 → 照片 → 營業時間 → 交通/攜帶
 * → 活動條 → 毛孩友善快查 → 更多照片(左右滑)。資料見 a/spots.ts。
 */
export function PlaceInfo({ place, actions }: { place: Spot; actions?: ReactNode }) {
  return (
    <div className="stack a-place" style={{ gap: 12 }}>
      <div className="stack" style={{ gap: 6 }}>
        <h2 className="a-place__name">{place.name}</h2>
        <span className="a-place__addr">{place.address}</span>
        <span className="a-place__fac">{place.tagline}</span>
      </div>
      {actions && <div className="a-chips" style={{ gap: 12, marginTop: 4, marginBottom: 4 }}>{actions}</div>}
      <div className="a-place-photo a-spot__photo" role="img" aria-label={`${place.name}照片`} style={{ backgroundImage: `url(${place.hero})` }} />
      <div className="a-hours a-spot__hours"><Icon name="clock" size={24} />營業時間：{place.hours}</div>
      <div className="a-spot__info">
        <div><b>交通</b><span>{place.transport}</span></div>
        <div><b>{place.bringLabel}</b><span>{place.bring}</span></div>
      </div>
      <p className="a-spot__activity">{place.activity}</p>
      <section className="stack a-spot__quick" style={{ gap: 10, marginTop: 2 }}>
        <h3 className="a-h15">毛孩友善快查</h3>
        {place.quick.map((row, i) => (
          <div key={QUICK_LABELS[i]} className="a-spot__qrow">
            <b>{QUICK_LABELS[i]}</b>
            <div className="a-tags">{row.map((t) => <span key={t} className="a-feature a-spot__tag">{t}</span>)}</div>
          </div>
        ))}
      </section>
      <section className="stack" style={{ gap: 8, marginTop: 14 }}>
        <h3 className="a-h15">{place.photosTitle ?? '更多照片（示意照片，左右滑動）'}</h3>
        <div className="a-carousel" role="list">
          {place.photos.map((p, i) => (
            <figure key={i} className="a-carousel__item" role="listitem">
              <img src={p.src} alt={p.caption || `${place.name}照片 ${i + 1}`} width={150} height={112} loading="lazy" />
              {p.caption && <figcaption>{p.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </section>
    </div>
  )
}
