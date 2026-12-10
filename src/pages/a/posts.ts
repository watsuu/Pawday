/**
 * 毛孩照片分享牆(A19/A20)資料。
 * localStorage `pawday:posts` = `{ posts: Post[], liked: string[] }`:
 *   posts 為使用者自己發布的貼文(新的在前),liked 為按過「喜歡」的貼文 id(含示意貼文)。
 * 照片:預設三張示意照片存 `preset:N`;自己上傳的照片縮成小張 JPEG dataURL。
 */
import afuImg from '../../assets/a/new/post-afu.jpg'
import brothersImg from '../../assets/a/new/post-brothers.jpg'
import mochiImg from '../../assets/a/new/post-mochi.jpg'
import snowballImg from '../../assets/a/new/post-snowball.jpg'
import ahuiImg from '../../assets/a/new/post-ahui.jpg'
import share1 from '../../assets/a/new/share-mochi-1.jpg'
import share2 from '../../assets/a/new/share-mochi-2.jpg'
import share3 from '../../assets/a/new/share-mochi-3.jpg'
import memDaan from '../../assets/a/new/memory-daan.jpg'
import memHuashan from '../../assets/a/new/memory-huashan.jpg'
import memRiverside from '../../assets/a/new/memory-riverside.jpg'
import type { Memory } from '../../store/types'

const KEY = 'pawday:posts'

export interface Post {
  id: string
  /** 貼文標題,例:麻糬（犬） 或 柴犬｜阿福（犬） */
  pet: string
  place: string
  /** M/D */
  date: string
  text: string
  /** 圖片網址、`preset:N` 或 dataURL */
  photo: string
  /** CSS object-position(Figma 裁切位置) */
  focus?: string
  mine?: boolean
}

/** A20 的三張示意照片(分享照片內容 2004:23226 照片=1/2/3) */
export const PRESET_PHOTOS = [
  { key: 'preset:1', src: share1, focus: '50% 62%', thumbFocus: '50% 100%' },
  { key: 'preset:2', src: share2, focus: '50% 50%', thumbFocus: '50% 50%' },
  { key: 'preset:3', src: share3, focus: '50% 50%', thumbFocus: '50% 50%' },
] as const

/** A20 地點標籤 */
export const SHARE_PLACES = ['大安森林公園', '華山草原', '古亭河濱公園'] as const

/** 示意貼文(A19 2003:8178) */
export const DEMO_POSTS: Post[] = [
  { id: 'demo-afu', pet: '柴犬｜阿福（犬）', place: '華山草原', date: '11/28', text: '曬太陽曬到不想走了。', photo: afuImg },
  { id: 'demo-brothers', pet: '米克斯貓兄弟｜橘橘與小虎（貓）', place: '大安區', date: '11/27', text: '第一次一起出門打預防針，兩隻都很乖。', photo: brothersImg, focus: '50% 20%' },
  { id: 'demo-mochi', pet: '柴犬｜Mochi（犬）', place: '永康街寵物友善咖啡', date: '11/24', text: '陪喝咖啡的最佳夥伴。', photo: mochiImg },
  { id: 'demo-snowball', pet: '長毛貓｜雪球（貓）', place: '家裡', date: '11/20', text: '出遊回來後的撒嬌時間。', photo: snowballImg, focus: '50% 30%' },
  { id: 'demo-ahui', pet: '英短｜店長阿灰（貓）', place: '寵物用品店', date: '11/18', text: '逛街遇到超有架式的店長。', photo: ahuiImg },
]

interface Store { posts: Post[]; liked: string[] }

function read(): Store {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const v = JSON.parse(raw) as Partial<Store>
      return { posts: Array.isArray(v.posts) ? v.posts : [], liked: Array.isArray(v.liked) ? v.liked : [] }
    }
  } catch { /* ignore */ }
  return { posts: [], liked: [] }
}

function write(s: Store) {
  try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* 容量不足時略過 */ }
}

export const myPosts = () => read().posts
export const likedIds = () => read().liked

/** 切換喜歡,回傳新狀態 */
export function toggleLike(id: string): boolean {
  const s = read()
  const on = !s.liked.includes(id)
  write({ ...s, liked: on ? [...s.liked, id] : s.liked.filter((x) => x !== id) })
  return on
}

export function addPost(p: Omit<Post, 'id' | 'mine'>): Post {
  const post: Post = { ...p, id: `my-${Date.now().toString(36)}`, mine: true }
  const s = read()
  write({ ...s, posts: [post, ...s.posts].slice(0, 20) })
  return post
}

/** 貼文照片實際網址 */
export function photoSrc(photo: string): string {
  return PRESET_PHOTOS.find((p) => p.key === photo)?.src ?? photo
}
export function photoFocus(post: Pick<Post, 'photo' | 'focus'>): string | undefined {
  return post.focus ?? PRESET_PHOTOS.find((p) => p.key === post.photo)?.focus
}

/** 縮圖後轉 JPEG dataURL(同 PhotoUploader 做法),避免 localStorage 爆量 */
export function resizeImage(file: File, max = 480): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(img.src)
      resolve(c.toDataURL('image/jpeg', 0.72))
    }
    img.onerror = reject
    img.src = URL.createObjectURL(file)
  })
}

/* ---------- 回憶(A21 / A22 共用) ---------- */

/** 回憶縮圖:有自己的照片用第一張,否則依行程名稱用 Figma 示意照片 */
export function memoryThumb(m: Memory): string {
  if (m.photos[0]) return m.photos[0]
  if (m.tripTitle.includes('華山')) return memHuashan
  if (m.tripTitle.includes('河')) return memRiverside
  return memDaan
}

/** 「路程 2.3 km・停留 2 小時」→「2.3 km」 */
export function memoryDistance(m: Memory): string {
  return m.summary.match(/[\d.]+\s*km/)?.[0] ?? ''
}
