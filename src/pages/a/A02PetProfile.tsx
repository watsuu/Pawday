import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { TextField } from '../../components/Fields'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import type { Pet, PetSize, Species } from '../../store/types'
import { AChip, ADropdown, useFilePicker } from './ui'
import { log } from '../../research/logger'

const SPECIES: Species[] = ['狗', '貓', '兔', '其他']
const BREEDS: Record<string, string[]> = {
  狗: ['柴犬', '貴賓', '米克斯', '黃金獵犬'],
  貓: ['米克斯', '英國短毛貓', '布偶貓', '美國短毛貓'],
  兔: ['荷蘭侏儒兔', '垂耳兔', '獅子兔'],
  其他: ['其他'],
}
const SIZES: PetSize[] = ['小型', '中型', '大型']
const TRAITS = ['親人', '怕生', '活潑', '易緊張']

/** A02 寵物資料設定 (205:1963) */
export default function A02PetProfile() {
  const nav = useNavigate()
  const { data, update, showToast, reset } = useApp()
  const [pet, setPet] = useState<Pet>(data.pet)
  const set = (patch: Partial<Pet>) => setPet((p) => ({ ...p, ...patch }))
  const photo = useFilePicker(([p]) => set({ photo: p }))
  const toggleTrait = (t: string) => set({ traits: pet.traits.includes(t) ? pet.traits.filter((x) => x !== t) : [...pet.traits, t] })

  const save = () => {
    if (!pet.name.trim()) { log('pet_save_blocked', { reason: 'name_empty' }); showToast('請輸入寵物名字'); return }
    log('pet_saved', {
      filled: [...(['name', 'species', 'breed', 'size', 'health'] as const).filter((k) => !!String(pet[k] ?? '').trim()), ...(pet.traits.length ? ['traits'] : []), ...(pet.photo ? ['photo'] : [])],
      species: pet.species, size: pet.size, traits: pet.traits.length, hasPhoto: !!pet.photo,
    })
    update((d) => ({ ...d, pet }))
    showToast('已儲存寵物資料')
    nav('/')
  }

  return (
    <Screen title="寵物資料設定" tab="settings" footer={<Button variant="outline" icon="edit" onClick={save}>儲存</Button>}>
      <div className="stack" style={{ gap: 17 }}>
      <div className="stack" style={{ gap: 12 }}>
        <button type="button" className="a-pet-photo" onClick={photo.open}
          style={pet.photo ? { backgroundImage: `url(${pet.photo})`, borderStyle: 'solid' } : undefined} aria-label="上傳寵物照片">
          {!pet.photo && <><span className="a-pet-photo__main">＋ 上傳寵物照片</span><span className="a-pet-photo__sub">從相簿選擇</span></>}
          {pet.photo && (
            <span role="button" tabIndex={0} className="a-photo-remove" aria-label="移除照片"
              onClick={(e) => { e.stopPropagation(); set({ photo: undefined }) }}><Icon name="close" size={14} /></span>
          )}
        </button>
        {photo.input}
        <div style={{ marginTop: 1 }}><TextField value={pet.name} placeholder="寵物名字" onChange={(name) => set({ name })} /></div>
        <div className="row" style={{ gap: 16 }}>
          <ADropdown style={{ flex: 1 }} value={pet.species} options={SPECIES} placeholder="物種" onChange={(species) => set({ species, breed: '' })} />
          <ADropdown style={{ flex: 1 }} value={pet.breed} options={BREEDS[pet.species || '其他']} placeholder="品種" onChange={(breed) => set({ breed })} />
        </div>
      </div>

      <section className="stack" style={{ gap: 5 }}>
        <div className="row" style={{ gap: 9, alignItems: 'baseline' }}>
          <h2 className="a-h">體型</h2>
          <span className="a-size-note">肩高：小型 &lt;35cm・中型 35–55cm・大型 &gt;55cm</span>
        </div>
        <div className="a-grid4">
          {SIZES.map((s) => <AChip key={s} selected={pet.size === s} onClick={() => set({ size: s })}>{s}</AChip>)}
        </div>
      </section>

      <section className="stack" style={{ gap: 5 }}>
        <h2 className="a-h">性格標籤</h2>
        <div className="a-grid4">
          {TRAITS.map((t) => <AChip key={t} selected={pet.traits.includes(t)} onClick={() => toggleTrait(t)}>{t}</AChip>)}
        </div>
      </section>

      <section className="stack" style={{ gap: 5 }}>
        <h2 className="a-h">健康／注意事項</h2>
        <textarea className="a-textarea a-textarea--filled text-body" value={pet.health} placeholder="過敏、疾病、用藥紀錄"
          aria-label="健康／注意事項" onChange={(e) => set({ health: e.target.value })} />
      </section>

      <button type="button" className="a-link" onClick={() => { if (confirm('要把所有資料重設為示範資料嗎?')) { reset(); nav('/') } }}>
        重設示範資料
      </button>
      </div>
    </Screen>
  )
}
