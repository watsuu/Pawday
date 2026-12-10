import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { log } from '../../research/logger'
import checkDot from '../../assets/a/new/share-check.svg'
import { addPost, photoFocus, photoSrc, PRESET_PHOTOS, resizeImage, SHARE_PLACES } from './posts'
import './new.css'

const SPECIES_LABEL: Record<string, string> = { 狗: '犬', 貓: '貓', 兔: '兔', 其他: '其他' }
/** 原型示意日期(Figma 分享照片內容:11/29) */
const POST_DATE = '11/29'

function Check() {
  return <span className="n-share__check" aria-hidden><img src={checkDot} width={22} height={22} alt="" /><b>✓</b></span>
}

/** A20 新增照片分享(2003:8179;內容元件 分享照片內容 2004:23226) */
export default function A20NewPost() {
  const nav = useNavigate()
  const { data } = useApp()
  const [photo, setPhoto] = useState<string>(PRESET_PHOTOS[0].key)
  const [upload, setUpload] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [place, setPlace] = useState<string>(SHARE_PLACES[0])
  const [text, setText] = useState('')
  const input = useRef<HTMLInputElement>(null)

  const species = SPECIES_LABEL[data.pet.species]
  const pet = `${data.pet.name || '我的毛孩'}${species ? `（${species}）` : ''}`

  const pick = async (files: FileList | null) => {
    const f = files?.[0]
    if (!f) return
    setBusy(true)
    try {
      const url = await resizeImage(f)
      setUpload(url)
      setPhoto(url)
    } catch { /* 非圖片檔:略過 */ }
    setBusy(false)
  }

  const publish = () => {
    const post = addPost({ pet, place, date: POST_DATE, text: text.trim(), photo })
    log('post_created', { photos: 1, textLength: text.trim().length })
    nav('/a/19', { replace: true, state: { published: post.id } })
  }

  return (
    <Screen title="分享新照片" close="/a/19" footer={
      <>
        <Button onClick={publish}>發布到分享牆</Button>
        <p className="n-footnote">僅分享你選的照片、地點與說明（原型示意）</p>
      </>
    }>
      <div className="n-share">
        <img className="n-share__preview" src={photoSrc(photo)} alt="分享照片預覽" style={{ objectPosition: photoFocus({ photo }) }} />
        <p className="n-share__title">{pet}｜{place}・{POST_DATE}</p>
        <p className={`n-share__text ${text.trim() ? '' : 'is-empty'}`}>{text.trim() || '（尚未填寫說明）'}</p>

        <h2 className="n-share__h" id="share-photo">1. 選擇照片</h2>
        <div className="n-share__photos" role="radiogroup" aria-labelledby="share-photo">
          {PRESET_PHOTOS.map((p, i) => (
            <button key={p.key} type="button" role="radio" aria-checked={photo === p.key} aria-label={`照片 ${i + 1}`}
              className="n-share__opt" onClick={() => setPhoto(p.key)}>
              <img src={p.src} alt="" style={{ objectPosition: p.thumbFocus }} />
              {photo === p.key && <Check />}
            </button>
          ))}
          {upload ? (
            <button type="button" role="radio" aria-checked={photo === upload} aria-label="我上傳的照片"
              className="n-share__opt" style={{ width: 58 }} onClick={() => setPhoto(upload)}>
              <img src={upload} alt="" />
              {photo === upload && <Check />}
            </button>
          ) : (
            <button type="button" className="n-share__upload" onClick={() => input.current?.click()}>
              <Icon name={busy ? 'upload' : 'plus'} size={20} />
              {busy ? '處理中' : '上傳'}
            </button>
          )}
          <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { void pick(e.target.files); e.target.value = '' }} />
        </div>

        <h2 className="n-share__h" id="share-place">2. 選擇地點</h2>
        <div className="n-share__places" role="radiogroup" aria-labelledby="share-place">
          {SHARE_PLACES.map((p) => (
            <button key={p} type="button" role="radio" aria-checked={place === p} className="n-chip" onClick={() => setPlace(p)}>{p}</button>
          ))}
        </div>

        <h2 className="n-share__h"><label htmlFor="share-text">3. 說點什麼</label></h2>
        <textarea id="share-text" className={`n-share__input ${text ? 'is-filled' : ''}`} value={text} maxLength={100}
          placeholder="點一下填入說明（示意）" onChange={(e) => setText(e.target.value)} />
      </div>
    </Screen>
  )
}
