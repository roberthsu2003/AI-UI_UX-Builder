# Cloudflare Workers 功能與用量速查

[總覽](./README.md) ｜ [控制台](./04_Workers控制台.md) ｜ [客戶看稿](./07B_客戶看稿與合併.md) ｜ **功能與用量**

## 運算選單怎麼看？

發布校園市集只需要「運算」裡的 **Workers 和 Pages**。其他選項是不同用途的工具，看到空白圖表或升級按鈕，都可以先回作品清單。

![控制台示意圖，左側選取 Workers 和 Pages，右側列出作品與網址](./images/drop-result.svg)

| 截圖中的選項 | 用設計情境理解 |
| --- | --- |
| Workers 和 Pages | 上傳作品、找回網址、進入原專案更新內容。 |
| 可觀測性（Observability） | 協助查找程式執行時的錯誤。「找不到事件」只表示這次查詢沒有資料。要確認排版，請直接開作品網址。 |
| Workers for Platforms | 給經營建站平台、讓其他人也能發布網站的團隊使用。 |
| 容器（Containers） | 執行需要特定軟體環境的程式，例如影片轉檔。 |
| Durable Objects | 讓多人共用即時狀態，例如協作白板上同步移動的游標。 |
| 工作流程（Workflows） | 安排多步驟任務，例如收到報名、等候審核，再寄通知。 |
| 瀏覽器執行（Browser Rendering） | 讓程式自動開啟網頁、產生截圖。課堂上直接用手機驗收即可。 |
| Workers 方案 | 查看目前方案。校園市集只提供靜態檔案，可沿用免費方案。 |

## 每日十萬次是十萬位訪客嗎？

這個數字計算的是免費方案中執行後端程式的請求次數。校園市集的篩選功能在訪客的瀏覽器內執行，直接提供首頁、樣式、程式檔和圖片的請求不計入這項額度。詳見 [Cloudflare 靜態資源計費](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)。

<details>
<summary>選讀・檔案大小與免費方案用量</summary>

| 免費方案項目 | 官方限制 | 對設計者的影響 |
| --- | --- | --- |
| 靜態資源（Static Assets） | 直接供應靜態檔案的請求免費且不限次數，檔案儲存不另計費 | 一般圖片和首頁直接提供給訪客。若設定每次都先執行程式，需另外計算。 |
| 每個版本的靜態檔案 | 最多 20,000 個，每個最大 25 MiB（26,214,400 位元組） | 上傳前排除設計原檔，壓縮照片。大型影片考慮串流服務。這是 Workers 上限，個別上傳工具仍可能另有限制。 |
| 程式請求（Requests） | 每日 100,000 次，每次可用中央處理器時間（CPU Time）10 毫秒 | 用於執行後端程式。請求次數與訪客人數不同。 |
| 自動建置（Workers Builds） | 每月 3,000 建置分鐘，同時執行 1 次建置 | 多次推送可能排隊。這項額度與網站瀏覽量分開計算。 |

用量與方案可能調整，請核對 [靜態資源計費](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)、[平台限制](https://developers.cloudflare.com/workers/platform/limits/)、[程式計費](https://developers.cloudflare.com/workers/platform/pricing/) 與 [建置用量](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/)。

</details>

<details>
<summary>選讀・改版、預覽與問題排查</summary>

| 需求 | 可用功能 | 交付時要確認 |
| --- | --- | --- |
| 發布多頁作品集 | [靜態資源與內容傳遞網路（CDN）](https://developers.cloudflare.com/workers/static-assets/) | 核對每頁連結與檔案大小寫，也要直接貼上內頁網址測試。 |
| 改版後保留舊海報連結 | [重新導向（Redirects）](https://developers.cloudflare.com/workers/static-assets/redirects/) | 請製作者在發布資料夾加入 `_redirects`，列出舊路徑與新路徑，測試舊連結。 |
| 設定快取或允許嵌入的網站 | [回應標頭（Headers）](https://developers.cloudflare.com/workers/static-assets/headers/) | 靜態檔案可用 `_headers` 設定。由程式產生的回應需另外處理。 |
| 單頁作品重新整理出現找不到頁面 | [資源路由（Asset Routing）](https://developers.cloudflare.com/workers/static-assets/binding/) | 確認是獨立頁面、單頁應用程式（SPA）還是需要自訂錯誤頁，再決定找不到檔案時顯示什麼。 |
| 讓客戶先看稿 | [預覽網址](https://developers.cloudflare.com/workers/configuration/previews/)與 Cloudflare Access | 區分版本網址和建置產生的預覽，逐一測試允許與未允許的帳號。 |
| 分批發布新版 | [漸進式部署（Gradual Deployments）](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/gradual-deployments/) | 將流量分配給兩個版本。需要另外設計成效追蹤，才能判斷哪個設計較好。 |
| 查詢開站後的異常 | [指標](https://developers.cloudflare.com/workers/observability/metrics-and-analytics/)、[問題](https://developers.cloudflare.com/workers/observability/issues/)與[記錄查詢](https://developers.cloudflare.com/workers/observability/) | 提供出錯網址、發生時間與操作步驟。可用功能包含即時記錄、追蹤、查詢與匯出，依啟用狀態及方案而異。 |

</details>

## 需要後端或其他服務的功能

以下功能需要額外配置或開發。上傳網站檔案，不會自動建立資料庫、會員系統或收件流程。每項服務的價格和額度也要分別確認。

<details>
<summary>報名資料、公告、圖片與影片</summary>

| 想做的功能 | 可與 Workers 搭配的服務 | 設計交接重點 |
| --- | --- | --- |
| 活動報名與查詢 | 應用程式介面（API）、關聯式資料庫（D1）、既有資料庫連線加速（Hyperdrive） | 設計送出中、重複報名、額滿及失敗後重試。 |
| 活動公告與多語系文字 | 鍵值儲存（Workers KV） | 適合常讀、較少更新的內容。即時搶位要另外安排一致性控制。 |
| 上傳作品、縮圖、影片 | 物件儲存（R2）、圖片處理（Cloudflare Images）、影音串流（Stream） | 交代檔案格式、裁切比例、大小上限與載入失敗畫面。 |

</details>

<details>
<summary>即時協作、排程通知與智慧搜尋</summary>

| 想做的功能 | 可與 Workers 搭配的服務 | 設計交接重點 |
| --- | --- | --- |
| 即時剩餘名額或協作 | 狀態協調（Durable Objects）、雙向連線（WebSocket） | 定義多人同時操作、斷線及重新連線的狀態。 |
| 排程通知與報名後續處理 | 排程觸發（Cron Triggers）、訊息佇列（Queues）、工作流程（Workflows） | 區分「已收到申請」和「確認信已寄出」。寄信還需串接寄送服務。 |
| 以自然語言搜尋作品 | 人工智慧推論（Workers AI）、向量資料庫（Vectorize）、智慧搜尋（AI Search） | 設計等待、查無結果、回答來源和回報問題入口。 |

</details>

<details>
<summary>自動截圖、第三方整合與成效分析</summary>

| 想做的功能 | 可與 Workers 搭配的服務 | 設計交接重點 |
| --- | --- | --- |
| 自動擷取網頁或產生預覽 | 瀏覽器執行（Browser Run） | 規劃截圖尺寸、載入失敗與重試方式。 |
| 第三方整合與團隊協作 | 服務綁定（Service Bindings）、環境變數（Environment Variables）、機密（Secrets）、速率限制（Rate Limiting） | 區分測試和正式環境，私人金鑰只能放後端。 |
| 記錄活動成效 | 分析引擎（Analytics Engine） | 先定義「開始報名」與「完成報名」事件，避免將瀏覽量當成報名人數。 |

</details>

進一步查看 [Workers 功能總覽](https://developers.cloudflare.com/workers/)、[可連接的服務清單](https://developers.cloudflare.com/workers/configuration/bindings/) 與 [機密管理](https://developers.cloudflare.com/workers/configuration/secrets/)。

[⬅️ 上一章　客戶看稿](./07B_客戶看稿與合併.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　選修品牌網址 ➔](./09_GoDaddy網域註冊與設定.md)
