import { useApp } from '../../store/AppData'

/** 「麻糬（中型犬）」 */
export function usePetLabel() {
  const { pet } = useApp().data
  const species = pet.species === '狗' ? '犬' : pet.species === '其他' ? '' : pet.species
  return `${pet.name || '我的寵物'}（${pet.size}${species}）`
}
