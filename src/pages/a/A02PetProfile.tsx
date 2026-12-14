import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { TextField } from '../../components/Fields'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import type { Pet } from '../../store/types'
import { AAddChip, AChip, ADropdown, useFilePicker } from './ui'
import {
  PET_SIZES, SPECIAL_SUBS, SPECIES_INFO, TRAITS, UI_SPECIES, toStoreSpecies, uiSpeciesOf, writeSpeciesHint,
  type SpecialSub, type UiSpecies,
} from './places'
import { log } from '../../research/logger'
import './new.css'

/** A02 寵物資料設定 (205:1963 v3)— 物種決定品種、體型說明與出遊提醒 */
export default function A02PetProfile() {
  const nav = useNavigate()
  const { data, update, showToast, reset } = useApp()
  const [pet, setPet] = useState<Pet>(data.pet)
  const init = uiSpeciesOf(data.pet.species, data.pet.breed)
  const [species, setSpecies] = useState<UiSpecies | ''>(init.species)
  const [sub, setSub] = useState<SpecialSub | ''>(init.sub)
  const set = (patch: Partial<Pet>) => setPet((p) => ({ ...p, ...patch }))
  const photo = useFilePicker(([p]) => set({ photo: p }))
  const toggleTrait = (t: string) => set({ traits: pet.traits.includes(t) ? pet.traits.filter((x) => x !== t) : [...pet.traits, t] })
  const customTraits = pet.traits.filter((t) => !TRAITS.includes(t))

  const infoKey = species === '特殊寵物' ? sub || null : species || null
  const info = infoKey ? SPECIES_INFO[infoKey] : null
  const sizeIdx = PET_SIZES.indexOf(pet.size)

  const pickSpecies = (s: UiSpecies) => {
    log('species_selected', { species: s })
    setSpecies(s)
    setSub('')
    set({ species: toStoreSpecies(s), breed: '' })
  }
  const pickSub = (s: SpecialSub) => {
    log('species_selected', { species: '特殊寵物', sub: s })
    setSub(s)
    set({ breed: '' })
  }

  const save = () => {
    if (!pet.name.trim()) { log('pet_save_blocked', { reason: 'name_empty' }); showToast('請輸入寵物名字'); return }
    log('pet_saved', {
      filled: [...(['name', 'species', 'breed', 'size', 'health'] as const).filter((k) => !!String(pet[k] ?? '').trim()), ...(pet.traits.length ? ['traits'] : []), ...(pet.photo ? ['photo'] : [])],
      species: pet.species, uiSpecies: species, sub, size: pet.size, traits: pet.traits.length, customTraits: customTraits.length, hasPhoto: !!pet.photo,
    })
    writeSpeciesHint(species, sub)
    update((d) => ({ ...d, pet }))
    showToast('已儲存寵物資料')
    nav('/a/01')
  }

  return (
    <Screen title="寵物資料設定" close="/a/01" tab="settings" footer={<Button variant="outline" icon="edit" onClick={save}>儲存</Button>}>
      <div className="stack" style={{ gap: 18 }}>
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
          <TextField value={pet.name} placeholder="寵物名字" onChange={(name) => set({ name })} />
        </div>

        <section className="stack" style={{ gap: 8 }}>
          <h2 className="a-h2">物種</h2>
          <div className="a-species" role="group" aria-label="物種">
            {UI_SPECIES.map((s) => (
              <button key={s} type="button" className="a-species__chip" aria-pressed={species === s} onClick={() => pickSpecies(s)}>{s}</button>
            ))}
          </div>
          {species === '特殊寵物' ? (
            <div className="a-species" role="group" aria-label="特殊寵物類別">
              {SPECIAL_SUBS.map((s) => (
                <button key={s} type="button" className="a-species__sub" aria-pressed={sub === s} onClick={() => pickSub(s)}>{s}</button>
              ))}
            </div>
          ) : (
            <span className="a-note">下方品種、體型與出遊提醒會依物種調整</span>
          )}
          <div className="n-breed">
            <ADropdown value={pet.breed} options={info?.breeds ?? []} placeholder="品種（點選選擇）"
              display={(b) => `品種：${b}`} variant="outline" style={{ width: '100%' }}
              onChange={(breed) => { log('breed_selected', { species: infoKey, index: info?.breeds.indexOf(breed) ?? -1 }); set({ breed }) }} />
          </div>
        </section>

        <section className="stack" style={{ gap: 8 }}>
          <div className="row" style={{ gap: 9, alignItems: 'baseline', flexWrap: 'wrap' }}>
            <h2 className="a-h2">體型</h2>
            <span className="a-size-note">{(info ?? SPECIES_INFO.犬).sizeNote}</span>
          </div>
          <div className="a-chips" style={{ gap: 12 }}>
            {(info ?? SPECIES_INFO.犬).sizes.map((label, i) => (
              <AChip key={label} selected={sizeIdx === i} onClick={() => set({ size: PET_SIZES[i] })}>{label}</AChip>
            ))}
          </div>
          {info && (
            <div className="a-remind">
              <b>{species === '特殊寵物' ? sub : species}出遊提醒</b>
              {info.tips.map((t) => <span key={t}>• {t}</span>)}
            </div>
          )}
        </section>

        <section className="stack" style={{ gap: 8 }}>
          <h2 className="a-h2">性格標籤（可複選）</h2>
          <div className="a-chips" style={{ gap: 10 }}>
            {[...TRAITS, ...customTraits].map((t) => <AChip key={t} selected={pet.traits.includes(t)} onClick={() => toggleTrait(t)}>{t}</AChip>)}
            <AAddChip onAdd={(t) => {
              log('trait_custom_added', { length: t.length })
              if (!pet.traits.includes(t)) set({ traits: [...pet.traits, t] })
            }} />
          </div>
        </section>

        <section className="stack" style={{ gap: 8 }}>
          <h2 className="a-h2">健康／注意事項</h2>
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
