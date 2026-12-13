# 看懂 Cloudflare Workers 控制台

[總覽](./README.md) ｜ [確認上線](./03_手機驗收.md) ｜ **控制台** ｜ [更新版本](./05_更新與回復版本.md)

登入 [Cloudflare 控制台](https://dash.cloudflare.com/)，先確認左上角的帳戶，再選「運算」→「Workers 和 Pages」→ 點進網站名稱。上方會顯示目前的專案和環境。以下以繁體中文介面中的「生產」環境為例。

![Workers 網域分頁示意，依序標出造訪、正式網址、版本預覽和新增網域](./images/worker-domains.svg)

## 先找到能交給客戶的網址

1. 點右上角「造訪」，核對畫面是否為目前正式版本。要分享品牌網址時，請直接開啟下方已綁定的完整網域再複製。
2. 在專案上方選「網域」。網站網址（`Worker URL`）區塊綠色「生產」那一列是平台提供的正式入口。右側開關控制這個入口能否使用。
3. 灰色「預覽」那一列可能寫著 `*-market.studio.workers.dev`。星號代表多個可能的版本，不能直接複製這串給客戶。要看特定版本，請從「部署」選擇版本並尋找實際可開啟的網址。
4. 往下看「自訂網域與路由」。若清單已列出 `www.example.com`，請在無痕視窗開啟 `https://www.example.com/` 核對。空白代表還沒有列出自訂設定，平台網址仍可使用。

| 右側按鈕 | 適合何時用 |
| --- | --- |
| 新增網域（Add domain） | 將完整主機名稱交由這個網站提供內容，例如整個 `www.example.com`。要先把網域加入 Cloudflare 並啟用。 |
| 新增路由（Add route） | 既有網站由另一台伺服器提供內容，只想讓指定路徑經過 Worker，例如 `example.com/events/*`。需要對應的代理網域記錄。一般作品集可直接使用新增網域。 |
| 邀請（Invite） | 給需要協作的成員。送出前檢查帳號、角色和可管理的範圍。只要看作品的客戶，給網站連結即可。 |

## 日常管理先看這四個分頁

| 分頁 | 遇到什麼問題時打開？ | 先看哪裡？ |
| --- | --- | --- |
| 概觀（Overview） | 我開對專案了嗎？ | 對照名稱、最近活動與網站入口。 |
| 部署（Deployments） | 哪一版正在上線？ | 核對生效版本、部署時間、版本識別碼，必要時回復。 |
| 網域（Domains） | 哪些網址能開啟作品？ | 核對生產、預覽和自訂網域三個入口。 |
| 存取控制（Access） | 客戶提案只給指定人看？ | 確認保護範圍及允許登入的對象。 |

<details>
<summary>進階查閱｜網站異常或要設定自動部署時，另外四個分頁怎麼用？</summary>

| 分頁 | 遇到什麼問題時打開？ | 先看哪裡？ |
| --- | --- | --- |
| 指標（Metrics） | 改版後錯誤是否增加？ | 選相同長度的日期區間，比較請求數、錯誤與處理時間。一次開頁可能載入多個檔案，請求數不能當作訪客人數。 |
| 可觀測性（Observability） | 有人回報送出失敗，怎麼找線索？ | 先記下發生時間和網址，再查可用的記錄（Logs）和追蹤（Traces）。未開啟收集時可能沒有歷史資料。 |
| 問題（Issues） | 同一種程式錯誤是否反覆發生？ | 查看分組後的例外、伺服器錯誤與發生次數。按鈕太小、字體跑版仍要自己看畫面。 |
| 設定（Settings） | 想讓 GitHub 更新後自動上線？ | 找建置（Builds）連接儲存庫。環境變數、機密和服務綁定由需要後端功能的專案使用。 |

</details>

## 只讓指定客戶看稿

開啟預覽功能並不會自動保密。請先用非機密範例測試。

1. 在「網域」確認要保護的入口，從「啟用 Access」或「Access」進入。首次使用可能需要完成 Cloudflare Zero Trust 設定。
2. 選定保護正式網址、版本網址或兩者，建立允許規則（Allow），只列入指定的電子郵件地址。若另有品牌網域，確認它也受到保護。
3. 儲存後用無痕視窗逐一測試。未登入時應先出現身分驗證，用獲准帳號登入後才看見網站。若任何入口仍可直接開啟，先不要放上保密資料。

> **關閉預覽不會同時關閉正式網站。** 反過來，停用平台正式網址也不能代替檢查品牌網址。每個對外入口都要分別確認。

官方參考　[網域分頁](https://developers.cloudflare.com/changelog/post/2026-05-14-domains-tab/) · [版本網址與權限](https://developers.cloudflare.com/workers/configuration/previews/) · [正式網址](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) · [路由](https://developers.cloudflare.com/workers/configuration/routing/routes/) · [監測功能](https://developers.cloudflare.com/workers/observability/)

[⬅️ 上一章　確認上線](./03_手機驗收.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　更新版本 ➔](./05_更新與回復版本.md)
