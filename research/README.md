# Pawday 遠端測試:資料收集

依簡報「遠端測試的資料收集方法」實作,前測/後測略過。受測者依《受測者訪綱:App Prototype 使用性測試》操作 https://pawday-brown.vercel.app/ 。

| 工具 | 回答什麼 | 怎麼收 |
| --- | --- | --- |
| 行為記錄 | 使用網站的過程中做了什麼 | 網站自己記事件 → Apps Script → Google Sheet(每位受測者一個分頁) |
| 螢幕錄影 | 為什麼會這樣做 | Microsoft Clarity(已用受測者編號當自訂使用者識別碼) |

## 運作方式

1. **受測者編號**:網址帶 `?pid=編號`,例如 `https://pawday-brown.vercel.app/?pid=P01`(`?pid=` 要放在 `#` 前面)。
   - 網站記住編號,之後換頁、重新整理、關掉再開都沿用。
   - **網址沒有 pid、也沒記住過 pid 的造訪者完全不記錄**。
   - 換成新的編號時,網站會清空原型資料,讓每位受測者從相同的初始資料開始。
2. **事件記錄**:每個事件先存在瀏覽器佇列,每 5 秒或切走分頁時批次送到 Apps Script。斷網或關分頁時沒送出的,下次開啟會補送;Apps Script 會用事件 ID 去除重複。
3. **Clarity**:網站會呼叫 `clarity('identify', pid)`,並設定自訂標籤 `pid`、`device`、`screen`(畫面編號)。在 Clarity「錄製內容」用篩選 → 自訂使用者識別碼 / 自訂標籤,就能找到某位受測者或某個畫面的錄影。輸入框內容 Clarity 預設會遮罩。

相關程式:`src/research/`(`session.ts` 編號、`logger.ts` 佇列與送出、`ResearchTracker.tsx` 自動事件與 Clarity、`stages.ts` 畫面 → 訪綱階段)。各頁的任務事件是 `log('事件名', {...})`。

## 設定步驟(你要做的)

### 1. 建立 Google Sheet 與 Apps Script
1. 新建一份 Google Sheet(例如「Pawday 測試記錄」)。
2. 選單「擴充功能 → Apps Script」,刪掉預設內容,貼上 [`apps-script/Code.gs`](apps-script/Code.gs) 全部內容。
3. 把第 12 行 `var TOKEN = 'change-me';` 改成自己的一串字(例如 `pawday-2026-xxxx`),存檔。
4. 右上「部署 → 新增部署作業」→ 類型選「網頁應用程式」:
   - 執行身分:**我**
   - 誰可以存取:**所有人**
5. 第一次會要求授權(Google 會警告「未經驗證的應用程式」,選「進階 → 前往」)。完成後複製「網頁應用程式網址」(`https://script.google.com/macros/s/…/exec`)。
6. 用瀏覽器打開該網址,看到 `{"ok":true,"message":"Pawday logger is running"}` 代表部署成功。
   - 之後若修改 `Code.gs`,要用「部署 → 管理部署作業 → 編輯 → 版本選新版本」更新,網址才會維持不變。

### 2. 設定 Vercel
1. Vercel 專案 → Settings → Environment Variables,新增(Production 與 Preview 都勾):
   - `VITE_LOG_ENDPOINT` = 上一步的網頁應用程式網址
   - `VITE_LOG_TOKEN` = 與 `Code.gs` 中 `TOKEN` 相同的字串
2. 確認 Vercel 部署的分支包含這次的程式(本次推在 `claude/fervent-heisenberg-dca11z`;若 Vercel 部署 `main`,請先合併)。
3. 重新部署(Deployments → 最新一筆 → Redeploy)。環境變數只在建置時讀入,**改完一定要重新部署**。

> 網址與 TOKEN 會包含在前端程式中,有心人看得到;TOKEN 只是擋掉隨意送來的資料,不是密碼。測試結束後可在 Apps Script 停用部署。

### 3. 上線前自己測(簡報:上線前一定要自己測)
- [ ] 打開 `https://pawday-brown.vercel.app/?pid=TEST01`,照訪綱從 1A 走到 2H。
- [ ] 手機和電腦各測一次(可用 `TEST01`、`TEST02` 區分)。
- [ ] 中途切到別的分頁、關掉分頁再打開,確認事件還在、沒有重複。
- [ ] 打開 Sheet:有 `TEST01` 分頁,每個任務的事件都有、沒有多出來的。
- [ ] 打開沒有 pid 的網址,Sheet 不應出現新資料。
- [ ] Clarity 後台(資料約 30 分鐘–2 小時後出現)用自訂使用者識別碼 `TEST01` 找到錄影。
- [ ] 測完把 TEST 分頁刪掉或改名,避免混入正式資料。

### 4. 正式測試
- 每位受測者一個專屬連結:`https://pawday-brown.vercel.app/?pid=P01`、`?pid=P02`…(只能用英數字、`-`、`_`,最多 20 字)。
- 研究員依訪綱口頭給指導語;受測者用自己的手機或電腦操作。
- 若受測者中途換裝置,用同一個連結即可接續(新裝置會從初始資料開始)。

### 5. 分析
- **Sheet = 發生什麼**:篩選事件、算各畫面停留秒數(`page_leave` 的 `seconds`)、任務是否完成(下表的完成事件)、返回次數(`back_click`)、空白處點擊(`click_blank`)。
- **Clarity = 為什麼**:依受測者編號找錄影,看猶豫、來回、怒點擊、死點擊;把關鍵片段存成片段當證據。
- **對時間**:Sheet 的「客戶端時間」是受測者裝置的本地時間,可和 Clarity 錄影時間軸對照。

## 本機紀錄與受測路線

- 帶 `?pid=` 時,事件除了送到 Sheet,也存一份在瀏覽器;到 `#/screens` 按「匯出事件 JSON」下載(欄位:timestamp、screen、component、action 及完整欄位)。
- 受測路線:網址加 `?route=daan|huashan|guting|rongjin|haoshimao|liming`(預設華山1914;後三者為直線距離示意路線;超過 2 km 才會出現停靠點建議),例:`https://pawday-brown.vercel.app/?pid=P01&route=huashan`。`#/screens` 也有切換連結。

## Sheet 欄位

| 欄位 | 說明 |
| --- | --- |
| 收到時間 | Apps Script 收到的時間(批次送出,同批會相同) |
| 受測者編號 | `pid` |
| 裝置 | mobile(<600px)/ tablet(<1024px)/ desktop |
| 工作階段 | 每次開啟網站一個隨機碼 |
| 事件 | 事件名稱(見下表) |
| 訪綱階段 | 由畫面推得,例如 `1D 規劃路線`(同一畫面可能出現在不同任務,以事件順序為準) |
| 畫面 | 原型畫面編號,例如 `A08` |
| 路由 | 網址路徑 |
| 客戶端時間 | 事件發生時的裝置時間(毫秒) |
| 內容 | 事件細節(JSON);不含受測者輸入的文字與照片,只記長度/數量 |
| 事件ID | 去重用 |

## 事件定義

### 自動事件(所有畫面)

| 事件 | 觸發時機 | 判讀指標 | 可能代表 |
| --- | --- | --- | --- |
| `session_start` | 開啟網站 | 裝置、視窗大小 | 受測環境 |
| `page_enter` / `page_leave` | 進入 / 離開畫面;`seconds` 為停留秒數 | 各畫面停留時間、瀏覽順序 | 停留過久:看不懂或在比較;過短:略過內容 |
| `click` | 點擊按鈕、連結、輸入框等 | 點了什麼、次數 | 搭配錄影看操作路徑 |
| `click_blank` | 點到不可互動處 | 次數、座標 | 以為可以點(預期落差) |
| `back_click` / `close_click` | 上標返回 / ✕ | 次數 | 走錯路、來回確認 |
| `tab_click` | 底部 tab | 從哪個畫面跳到哪個 tab | 迷路或想跳出任務 |
| `visibility_hidden` / `visibility_visible` | 切走 / 回到分頁 | 離開時間 | 分心、去查其他資料 |

### 任務事件

| 訪綱任務 | 畫面 | 事件 | 判讀 |
| --- | --- | --- | --- |
| 0B 開場 | T01–T04 | `tutorial_step`(上一步 / 下一步 / 跳過 / 開始使用) | 是否看完新手教學、在哪一頁跳過 |
| 1A 建立寵物資料 | A02 | `pet_saved`、`pet_save_blocked`、`species_selected`、`breed_selected`、`trait_custom_added` | 填了哪些欄位;被擋住代表必填不清楚 |
| 1B 尋找靈感 | A01 | `place_opened`(from: home)、`memories_opened` | 點了哪張推薦卡 |
| | A03 | `shared_trip_filter`、`shared_trip_selected`、`shared_trip_favorited`、`trip_applied` / `trip_apply_blocked` | 是否找到並套用行程 |
| | A04 | `place_search`(只記字數 length 與結果數 results)、`place_opened`(from: explore) | 是否用搜尋、點了哪個景點 |
| | A05 | `place_viewed`、`place_primary_clicked`(action: book / map / call)、`place_added_to_trip` | 「預約／查看地圖／撥打急診」「加入行程」入口是否被發現 |
| 1C 預約店家 | A06 / A14 | `booking_submitted` / `booking_blocked`、`booking_confirmed`、`booking_edit` | 預約是否完成、缺哪個欄位 |
| 1D 規劃路線 | A07 | `destination_set`、`route_plan_started` | |
| | A08 | `transport_selected`、`trip_start_set`、`trip_end_set`、`trip_saved`、`trip_depart_clicked` | 是否儲存行程 |
| | A08 | `transport_selected`、`stop_added`、`stop_removed`、`trip_saved`、`next_to_prep`、`od_edit_opened`、`trip_start_set`、`trip_end_set` | 交通方式、是否加入停靠點(超過 2 km 才有建議)、是否用「修改」換起訖點 |
| | A08 → A23 | `walkway_info_opened`、`a23_role_switched`(role: iris / chris) | 是否查看人行步道資訊、是否切換角色 |
| | A03 | `search_submitted`、`search_suggestion_clicked`、`search_no_result_explore` | 是否用搜尋找到目的地 |
| 2B 尋求協助 | B02-4 | `calm_card_viewed` | 安撫小卡看到第幾張 |
| | A11 | `checklist_toggled`、`checklist_item_added`、`prep_done` | 勾了幾項 |
| | A12 | `navigation_started`、`alert_shown`(`trigger`: timer = 開始導航 8 秒後自動 / map_click;`inline`: 在 A12 上彈出)、`alert_dismissed`、`alert_suppressed`(設定關閉通知)、`arrived_clicked`、`nav_help_clicked` | 進入行程中情境 |
| 2A 異常通知 | B01(A12 上的彈窗,只跳一次) | `alert_shown`、`shelter_input`(只記長度)、`rest_overlay_opened`、`alert_help_clicked`、`alert_alt_route_clicked`、`alert_closed` | 選了哪個選項 |
| | A18 | `alt_route_selected`(hospital / rain_ride / go_home / keep_route) | 選了哪條替代路線 |
| 2B 尋求協助 | B02 / B02-1~3 | `problem_category_selected`、`problem_selected`、`sos_clicked` | 是否找到正確問題分類(兩層) |
| | B03 | `guide_understood`、`guide_to_report`、`guide_still_need_help` | 看完指引的下一步 |
| | B04 | `report_trip_selected`、`report_check_toggled`、`report_photo_added`、`report_photo_reset`、`report_submitted` | 記錄的填寫量 |
| 2C 緊急求救 | B05 / B08 / B07 | `hospital_filter`(物種、結果數)、`hospital_selected`、`call_started`、`call_control`、`call_ended`、`nav_to_hospital` | 先打電話或直接導航 |
| | B09 / B10 / B11 | `nav_to_hospital_confirmed`、`hospital_nav_started`、`hospital_arrived`、`medical_record_saved`(只記長度)、`medical_record_to_report` | 是否完成就醫流程 |
| 2D 後續行程 | B06 | `next_plan_option` | 選擇及原因(搭配訪談) |
| 其他(回憶) | A12-1 / A13 / A16 / A21 / A22 | `arrival_viewed`、`activity_record_clicked`、`memory_tag_toggled`、`memory_tag_custom_added`、`memory_rating_set`、`memory_photo_added`、`memory_saved`、`memories_opened`、`memory_opened`、`memory_shared`、`memory_share_other_clicked`、`year_review_opened` | 回憶功能使用 |
| 其他(設定) | A17 | `settings_toggle` | 是否關閉行程中異常通知 |
