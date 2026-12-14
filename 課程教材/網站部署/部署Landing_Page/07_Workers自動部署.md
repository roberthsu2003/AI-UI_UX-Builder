# 第一次連接 GitHub 與 Cloudflare

[總覽](./README.md) ｜ [06A 回家接續](./06A_回家接續編輯.md) ｜ **首次設定** ｜ [日常改稿](./07A_日常改稿與發布.md)

若第 06 章已連接成功，直接核對下表，不必重新連接。接好後，Cloudflare 會留意 GitHub 上的改動，依照你推送的分支決定要更新正式網站或產生草稿預覽。

![推送後由 Workers Builds 檢查，失敗停下，成功才更新正式網址](./images/deploy-overview.svg)

- **持續整合（CI）**　每次推送後，Cloudflare 的建置服務（Workers Builds）執行練習包的檔案檢查。缺少首頁、檔案過大等問題會讓流程停下。
- **持續部署（CD）**　正式分支通過檢查後，自動發布到指定的 Worker。檢查只能確認部分檔案條件，仍要自己確認排版、文案和按鈕。

## 選取原網站與儲存庫

先確認已完成 [GitHub Desktop 版本管理](./06_GitHub_Desktop版本管理.md)。請選純靜態的練習網站做第一次操作。正式客戶網站若有後端、特殊路由、綁定或存取設定，需要先核對設定檔，避免部署時改變原配置。

1. 開啟 [Cloudflare 控制台](https://dash.cloudflare.com/) →「Workers 和 Pages」→ **原本的網站** →「設定」→ 建置（`Builds` 或 `Build`）→ 連接（`Connect`）。
2. 選 GitHub，依提示授權 Cloudflare 讀取儲存庫。若有權限範圍選項，選指定儲存庫（`Only select repositories`），勾選 `campus-market`。
3. 回到 Cloudflare，選正確的 GitHub 帳號與儲存庫。核對網站名稱和 `wrangler.jsonc` 的 `name` 完全一致。

## 填寫建置設定

依下表填寫。指令只需貼在雲端設定欄，不用開啟終端機。

| 設定欄位 | 本練習填法 |
| --- | --- |
| 正式分支（Production branch） | `main`，或建立儲存庫時記下的實際名稱 |
| 根目錄（Root directory） | 本例填 `/landing-page/`。若檔案就在最外層則填 `/`。這一層要能找到 `check.mjs` 和 `wrangler.jsonc`，不要選 `public` |
| 建置指令（Build command） | `node check.mjs`，執行練習包檢查 |
| 部署指令（Deploy command） | `npx wrangler deploy`，發布設定檔指定的 `public` |
| 預覽建置（Preview builds） | 要先看稿再上線時啟用非正式分支建置，保留預覽指令 `npx wrangler preview` |

確認 `public` 是打算上線的內容，再儲存連線。若畫面提供立即部署選項，請先核對目標。若尚未啟動，下一章的推送會觸發建置。

**完成條件**　原專案的建置設定能看到正確的儲存庫、正式分支與建置指令。若尚未連線成功，查看 [常見問題](./07A_日常改稿與發布.md#哪一步出了問題)。

官方參考　[連接現有 Worker](https://developers.cloudflare.com/workers/ci-cd/builds/) · [建置與預覽指令](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

[⬅️ 上一章　回家接續](./06A_回家接續編輯.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　日常改稿 ➔](./07A_日常改稿與發布.md)
