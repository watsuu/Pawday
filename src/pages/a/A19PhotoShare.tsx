import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { log } from '../../research/logger'
import { DEMO_POSTS, likedIds, myPosts, photoFocus, photoSrc, toggleLike, type Post } from './posts'
import './new.css'

/** 按讚(2004:22703):未讚「喜歡」/ 已讚「已喜歡」 */
function LikeButton({ id }: { id: string }) {
  const [on, setOn] = useState(() => likedIds().includes(id))
  return (
    <button type="button" className="n-like" aria-pressed={on} onClick={() => {
      const next = toggleLike(id)
      setOn(next)
      log('post_liked', { id, on: next })
    }}>
      <Icon name="heart" size={18} />
      {on ? '已喜歡' : '喜歡'}
    </button>
  )
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className="n-post">
      <img className="n-post__photo" src={photoSrc(post.photo)} alt={`${post.pet}的照片`} style={{ objectPosition: photoFocus(post) }} />
      <div className="n-post__body">
        <h2 className="n-post__title">{post.pet}</h2>
        <p className="n-post__meta">{post.place}・{post.date}</p>
        <div className="n-post__row">
          <p className="n-post__text">{post.text}</p>
          <LikeButton id={post.id} />
        </div>
      </div>
    </article>
  )
}

/** A19 毛孩照片分享(2003:8178);剛發布時為 A19（已發布）(2004:23317) */
export default function A19PhotoShare() {
  const nav = useNavigate()
  const { state } = useLocation() as { state: { published?: string } | null }
  const [mine] = useState(myPosts)
  const justPosted = state?.published ? mine.find((p) => p.id === state.published) : undefined
  const others = mine.filter((p) => p !== justPosted)

  return (
    <Screen title="毛孩照片分享" tab="home" close>
      <div className="n-feed">
        {justPosted ? (
          <>
            <p className="n-published" role="status">✓ 已分享到毛孩照片分享牆</p>
            <article className="n-mine">
              <img className="n-mine__photo" src={photoSrc(justPosted.photo)} alt="我分享的照片" style={{ objectPosition: photoFocus(justPosted) }} />
              <h2 className="n-share__title">{justPosted.pet}｜{justPosted.place}・{justPosted.date}</h2>
              <p className={`n-share__text ${justPosted.text ? '' : 'is-empty'}`}>{justPosted.text || '（尚未填寫說明）'}</p>
              <LikeButton id={justPosted.id} />
            </article>
          </>
        ) : (
          <>
            <p className="n-label n-feed__intro">看看大家和毛孩的日常（示意貼文）</p>
            <Button className="n-btn-48 n-feed__cta" onClick={() => nav('/a/20')}>＋ 分享我的照片</Button>
          </>
        )}
        {others.map((p) => <PostCard key={p.id} post={p} />)}
        {DEMO_POSTS.map((p) => <PostCard key={p.id} post={p} />)}
        {justPosted && <Button variant="outline" className="n-btn-48" onClick={() => nav('/a/21')}>回到回憶總覽</Button>}
      </div>
    </Screen>
  )
}
