import type { ReactNode } from 'react'
import { Card, InfoRows, Photo, Section, Tag } from '../../components/Display'
import { StarRating } from '../../components/Pickers'
import type { Place } from '../../store/types'

/** A05 目的地資訊 / B08 醫院資訊 共用版型 */
export function PlaceInfo({ place, actions, rows }: { place: Place; actions?: ReactNode; rows: [string, string][] }) {
  return (
    <>
      <Photo height={180} label="景點照片" />
      <div className="stack">
        <div className="row row--between" style={{ alignItems: 'flex-start' }}>
          <div className="stack" style={{ gap: 2 }}>
            <h2 className="text-title-xl">{place.name}</h2>
            <span className="text-body text-secondary">{place.address}・{place.distance}</span>
          </div>
        </div>
        {actions && <div className="row">{actions}</div>}
      </div>
      <Section title="空間設備資訊">
        <div className="tags">{place.facilities.map((f) => <Tag key={f} accent>{f}</Tag>)}</div>
        <InfoRows rows={rows} />
      </Section>
      <Section title={<span className="row">其他飼主評價 <span className="text-accent">★ {place.rating}</span></span>}>
        <Card>
          <StarRating value={Math.round(place.rating)} size={16} />
          <p className="text-body">「{place.review}」</p>
          <span className="text-label text-secondary">麻糬媽・3 天前</span>
        </Card>
      </Section>
    </>
  )
}
