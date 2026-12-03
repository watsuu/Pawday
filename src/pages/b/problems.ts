/** B02 關心頁面的常見問題(Figma 52:1197 文案);short 用於 B03「發生[問題]時該怎麼辦？」 */
export interface Problem { text: string; short: string }

export const PROBLEM_GROUPS: { title: string; items: Problem[] }[] = [
  {
    title: '寵物健康與意外傷害',
    items: [
      { text: '寵物在戶外活動時突然中暑、呼吸急促或出現脫水症狀', short: '中暑' },
      { text: '寵物在旅途中不慎誤食不明食物、有毒植物或異物', short: '誤食' },
      { text: '寵物在遊玩時突然受傷、流血或扭傷', short: '受傷' },
    ],
  },
  {
    title: '走失與安全意外',
    items: [
      { text: '寵物在景點遊玩時突然掙脫牽繩走失', short: '走失' },
      { text: '寵物在陌生環境中受到驚嚇，突然暴衝或逃跑', short: '暴衝' },
      { text: '寵物不慎掉入水池、溪流或其他危險區域', short: '落水' },
    ],
  },
  {
    title: '交通與行程突發狀況',
    items: [
      { text: '寵物在車程中突然暈車、嘔吐或嚴重焦躁', short: '暈車' },
      { text: '出遊途中突然遇到暴雨、颱風或高溫天氣', short: '天候劇變' },
      { text: '寵物突然出現攻擊行為、持續吠叫或嚴重緊張，影響其他遊客', short: '情緒失控' },
    ],
  },
]

export const ALL_PROBLEMS = PROBLEM_GROUPS.flatMap((g) => g.items)
