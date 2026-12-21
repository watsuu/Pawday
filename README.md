# Pawday 互動原型

依 Figma「wireframe」檔(page「Wireframe v3(優化版)」)製作的可互動網頁原型:Vite + React + TypeScript,資料存在瀏覽器 localStorage。

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

- 手機優先(390 寬);平板與桌機照手機版置中顯示。
- `#/screens` 是畫面索引,可直接跳到 A01–A16、B01–B08、C01–C12 任一畫面。
- 設定 tab(A02)最下方「重設示範資料」可清回種子資料。

## 結構

| 路徑 | 內容 |
| --- | --- |
| `src/styles/tokens.css` | 顏色/間距/尺寸 token,名稱對應 Figma 標準色與規範 |
| `src/styles/typography.css` | 6 個文字樣式(Noto Sans TC) |
| `src/components/` | 頁面上標、tab、大/小按鈕、輸入框、下拉、日曆、星等、勾選、上傳照片、地圖示意、Overlay |
| `src/store/` | localStorage 資料層(`pawday:data:v1`)與示範資料 |
| `src/pages/{a,b,c}/` | ① 行程規劃、② 行程中、③ 叫車 三條流程 |

## 遠端測試資料收集

受測者編號、事件記錄(→ Google Sheet)與 Clarity 綁定的說明與設定步驟見 [`research/README.md`](research/README.md)。

## Figma 對應狀態

目前依 Figma 檔 wireframe v4(`EiD8L7we8bc8ZJXMHkKgOl`)與團隊互動規格更新:A01 今天推薦去哪裡(3 張推薦卡)、A04 搜尋＋六個景點、⑱ 六個景點專屬頁(資料在 `src/pages/a/spots.ts`)、A08 起訖點列＋「修改」、A23 Iris／Chris 角色切換;底部 4 分頁(主頁/協助/規劃/設定);已移除叫車、分享行程、照片牆、進階選擇;A08 依交通方式與 2 km 規則建議停靠點並可加入地圖(資料在 `src/data/routes.ts`);A08 → A11 準備物品清單 → A12 導航(8 秒後跳一次行程異常通知)→ A12-1 抵達後活動 → A13 → A16;B02 依嚴重程度排序、B02-4 寵物安撫、B05 依寵物篩選 → B09–B11 導航就醫。受測預設路線為家 → 華山1914,可用 `?route=`(daan、huashan、guting、rongjin、haoshimao、liming)切換。

已依 Figma 檔 wireframe (Copy) (Copy)(`UKGHRQ4zr6oRA0W6RpeyjF`,Wireframe v3)更新:新手教學 T01–T04、設定 A17、替代路線 A18、照片分享與回憶 A19–A22、人行步道 A23、B02 兩層分類、B09–B11 就醫、C06 立即叫車 / 確認預約時段、景點叫車 R1/R2;地圖改用可拖曳縮放的 `src/components/StreetMap.tsx`;華山草原 / 古亭河濱的各頁版本由 `src/pages/a/places.ts` 資料產生。A12 開始導航 8 秒後在原頁彈出 B01 異常通知(可在 A17 關閉)。

先前精修:

- **Tokens**:`src/styles/tokens.css` 的顏色對應 Figma Variables(註解附中文原名);Figma 沒有間距 Variables,間距照各畫面數值。文字樣式見 `typography.css`。
- **元件與 icon**:按鈕、上標、tab、互動框照元件頁;icon 為 Figma 匯出的 SVG(`src/assets/icons/`)。
- **畫面**:A01–A16、B01–B08、C01–C12 的版面、文案、導覽依各畫面與註解校正;圖片素材已下載到 `src/assets/{a,b,c}/`。
- 手機/平板(< 1024px)不顯示模擬狀態列與手勢條,電腦版保留。

### 尚未收斂(建議後續處理)

- 部分 Figma 樣式共用元件尚無法表達,目前以各流程的頁面層元件實作(`pages/a/ui.tsx`、`pages/b/BOverlay.tsx`、`pages/c/parts.tsx`):小尺寸 chip、icon 式開關、日曆、星等、清單型 overlay、照片上傳、真實地圖底圖。之後可整併回 `src/components/`。
- Figma 中未設 Variable 的灰階(如 `#9ea3ad`、`#d1d5db`、`#f3f4f6`)目前寫在各流程 CSS。
- `小型標題` 在 Figma 有 Medium 與 Bold 兩種用法,`.text-title-sm` 目前為 Bold。
- C04 車種卡片在 Figma 為佔位文字,依資料填入。
