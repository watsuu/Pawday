import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button, ChipMulti, ChipSelect } from '../../components/Buttons'
import { Section, Card } from '../../components/Display'
import { Select, TextArea, TextField } from '../../components/Fields'
import { PhotoUploader } from '../../components/Pickers'
import { useApp } from '../../store/AppData'
import type { Pet, PetSize, Species } from '../../store/types'

const SPECIES: Species[] = ['狗', '貓', '兔', '其他']
const BREEDS: Record<string, string[]> = {
  狗: ['柴犬', '貴賓', '米克斯', '黃金獵犬'],
  貓: ['米克斯', '英國短毛貓', '布偶貓', '美國短毛貓'],
  兔: ['荷蘭侏儒兔', '垂耳兔', '獅子兔'],
  其他: ['其他'],
}
const SIZES: PetSize[] = ['小型', '中型', '大型']
const TRAITS = ['親人', '怕吵', '活潑', '膽小', '會暴衝', '愛玩水', '不親狗']

/** A02 寵物資料設定 (205:1963) */
export default function A02PetProfile() {
  const nav = useNavigate()
  const { data, update, showToast, reset } = useApp()
  const [pet, setPet] = useState<Pet>(data.pet)
  const set = (patch: Partial<Pet>) => setPet((p) => ({ ...p, ...patch }))

  const save = () => {
    update((d) => ({ ...d, pet }))
    showToast('已儲存寵物資料')
    nav('/')
  }

  return (
    <Screen title="寵物資料設定" tab="settings" footer={<Button onClick={save} disabled={!pet.name}>儲存</Button>}>
      <PhotoUploader photos={pet.photo ? [pet.photo] : []} max={1} label="上傳寵物照片" onChange={(p) => set({ photo: p[0] })} />
      <TextField label="寵物名字" value={pet.name} placeholder="例如:麻糬" onChange={(name) => set({ name })} />
      <div className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
        <div className="grow">
          <Select label="物種" value={pet.species} options={SPECIES} onChange={(species) => set({ species, breed: '' })} />
        </div>
        <div className="grow">
          <Select label="品種" value={pet.breed} options={BREEDS[pet.species || '其他']} onChange={(breed) => set({ breed })} />
        </div>
      </div>
      <Section title="體型">
        <ChipSelect options={SIZES} value={pet.size} onChange={(size) => set({ size })} columns={3} />
        <Card muted>
          <span className="text-label">體型尺寸說明</span>
          <span className="text-body text-secondary">小型:10 kg 以下・中型:10–25 kg・大型:25 kg 以上</span>
        </Card>
      </Section>
      <Section title="性格標籤">
        <ChipMulti options={TRAITS} values={pet.traits} onChange={(traits) => set({ traits })} />
      </Section>
      <TextArea label="健康/注意事項" value={pet.health} placeholder="過敏、疾病、用藥紀錄…" onChange={(health) => set({ health })} />
      <button type="button" className="link-button text-label" onClick={() => { if (confirm('要把所有資料重設為示範資料嗎?')) { reset(); nav('/') } }}>
        重設示範資料
      </button>
    </Screen>
  )
}
