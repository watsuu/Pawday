import { TutorialGate } from '../t/tutorial'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { log } from '../../research/logger'
import pop1 from '../../assets/a/popular-1.jpg'
import pop2 from '../../assets/a/popular-2.jpg'
import pop3 from '../../assets/a/popular-3.jpg'
import cloudIcon from '../../assets/a/weather-cloud.svg'
import './new.css'

/** 熱門地點(Figma v3:三張各自的照片) */
const POPULAR = [
  { quote: '「草地超大，麻糬玩瘋了！」', place: '月興里農場・左右滑看更多 ›', id: 'farm', img: pop1 },
  { quote: '「河堤散步好舒服，傍晚最美」', place: '大稻埕碼頭', id: 'dadaocheng', img: pop2 },
  { quote: '「店員會主動準備水碗」', place: '汪汪森林寵物餐廳', id: 'wangwang', img: pop3 },
]

const HOURS = [
  { temp: '20℃', t: '上午10時' },
  { temp: '20℃', t: '上午11時' },
  { temp: '21℃', t: '下午12時' },
  { temp: '20℃', t: '下午1時' },
]

/** A01 主頁總覽 (450:4623) */
export default function A01Home() {
  const nav = useNavigate()
  return (
    <>
    <TutorialGate />
    <Screen
      title="主頁"
      back={false}
      tab="home"
      footer={
        // 回憶列與按鈕一起固定在導覽列上方,間隔照 Figma 450:4623(列底 655 → 按鈕頂 685 = 30px)
        <div className="footer--plain a01-footer">
          {/* 列 / 我的出遊回憶(4081:13758)→ A21 */}
          <button type="button" className="n-row n-row--home" onClick={() => { log('memories_opened', { from: 'home' }); nav('/a/21') }}>
            <Icon name="photo" />
            <span className="n-row__body"><span className="n-row__title">我的出遊回憶</span></span>
            <span className="n-row__chev" aria-hidden>›</span>
          </button>
          <Button icon="plus" onClick={() => nav('/a/03')}>開始安排行程</Button>
        </div>
      }
    >
      <section className="stack">
        <h2 className="a-h">最近大家都去哪裡</h2>
        <div className="a-hscroll">
          {POPULAR.map((p) => (
            <button key={p.id} type="button" className="a-popular" onClick={() => nav(`/a/05/${p.id}`)}
              style={{ backgroundImage: `url(${p.img})` }}>
              <span className="a-popular__caption">
                <span className="a-popular__quote">{p.quote}</span>
                <span className="a-popular__place">{p.place}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="stack">
        <h2 className="a-h">天氣資訊</h2>
        <div className="a-weather">
          <div className="a-weather__now">
            <span className="a-h">現在天氣</span>
            <span className="a-weather__temp">
              <span className="text-title-xl">19℃</span>
              <img src={cloudIcon} alt="多雲" width={17.5} height={14.5} />
            </span>
          </div>
          <div className="a-weather__hours">
            {HOURS.map((h) => (
              <div key={h.t} className="a-weather__hour">
                <span>{h.temp}</span>
                <img src={cloudIcon} alt="多雲" width={17.5} height={14.5} />
                <span>{h.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </Screen>
    </>
  )
}
