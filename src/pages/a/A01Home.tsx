import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { custom, img } from '../../images/slots'

const farmImg = img('A01-1')
const cloudIcon = img('WX-1')

/** 三張照片在 Figma 為同一張圖的不同裁切(166.67% 放大) */
const POPULAR = [
  { quote: '「草地超大，麻糬玩瘋了！」', place: '月興里農場・左右滑看更多 ›', id: 'farm', slot: 'A01-1', crop: undefined },
  { quote: '「河堤散步好舒服，傍晚最美」', place: '大稻埕碼頭', id: 'dadaocheng', slot: 'A01-2', crop: '50% 50%' },
  { quote: '「店員會主動準備水碗」', place: '汪汪森林寵物餐廳', id: 'wangwang', slot: 'A01-3', crop: '100% 50%' },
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
    <Screen
      title="主頁"
      back={false}
      tab="settings"
      footer={
        <>
          <Button icon="plus" onClick={() => nav('/a/03')}>開始安排行程</Button>
          <Button variant="outline" icon="photo" onClick={() => nav('/a/16')}>上一次回憶瀏覽</Button>
        </>
      }
    >
      <section className="stack">
        <h2 className="a-h">最近大家都去哪裡</h2>
        <div className="a-hscroll">
          {POPULAR.map((p) => (
            <button key={p.id} type="button" className="a-popular" onClick={() => nav(`/a/05/${p.id}`)}
              style={p.slot !== 'A01-1' && custom(p.slot)
                ? { backgroundImage: `url(${custom(p.slot)})` }
                : { backgroundImage: `url(${farmImg})`, ...(p.crop ? { backgroundSize: '166.67% 166.67%', backgroundPosition: p.crop } : null) }}>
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
  )
}
