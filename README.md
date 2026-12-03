# Pawday 互動原型

依 Figma「wireframe」檔(page「Wireframe v2(整理版)」)製作的可互動網頁原型:Vite + React + TypeScript,資料存在瀏覽器 localStorage。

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

## 待 Figma 校正

Figma MCP 呼叫額度用完,目前版本依 Figma 圖層結構與文字圖層建立。額度恢復後需補:

1. 用 `get_variable_defs` 取得 Variables 真實名稱與值,更新 `tokens.css` 中標 `(TBD)` 的項目(主色系名稱、`Gray/Background`、`Status/Warning`、藍色、圓角)。
2. 從「Icon 總覽」匯出 SVG,替換 `src/components/Icon.tsx` 中暫用的 lucide 圖示。
3. 逐畫面以 `get_design_context` 比對間距與元件內文(B01–B06、C04 卡片等文案為暫定)。
