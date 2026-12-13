# 06　讓改稿自動檢查與上線

[總覽](./README.md) ｜ [05 GitHub Desktop](./05_GitHub_Desktop版本管理.md) ｜ **06 自動部署** ｜ [07 功能與用量](./07_Workers功能與用量.md)

這次把市集地點從「操場入口」換成「圖書館前廣場」。完成後，原本的網址會顯示新地點，不用再次上傳資料夾。

![推送後由 Workers Builds 檢查，失敗停下，成功才更新正式網址](./images/deploy-overview.svg)

- **持續整合（CI）**　每次推送後，Cloudflare 的建置服務（Workers Builds）執行練習包的檔案檢查。缺少首頁、檔案過大等問題會讓流程停下。
- **持續部署（CD）**　正式分支通過檢查後，自動發布到指定的 Worker。檢查只能確認部分檔案條件，仍要自己確認排版、文案和按鈕。

## 1. 將原網站接到 GitHub

先確認已完成 [第 05 章](./05_GitHub_Desktop版本管理.md)。請選純靜態的練習網站做第一次操作。正式客戶網站若有後端、特殊路由、綁定或存取設定，需要先核對設定檔，避免部署時改變原配置。

1. 開啟 [Cloudflare 控制台](https://dash.cloudflare.com/) →「Workers 和 Pages」→ **原本的網站** →「設定」→ 建置（`Builds` 或 `Build`）→ 連接（`Connect`）。
2. 選 GitHub，依提示授權 Cloudflare 讀取儲存庫。若有權限範圍選項，選指定儲存庫（`Only select repositories`），勾選 `campus-market`。
3. 回到 Cloudflare，選正確的 GitHub 帳號與儲存庫。核對網站名稱和 `wrangler.jsonc` 的 `name` 完全一致。
4. 依下表填寫。指令只需貼在雲端設定欄，不用開啟終端機。

| 設定欄位 | 本練習填法 |
| --- | --- |
| 正式分支（Production branch） | `main`，或第 05 章記下的實際名稱 |
| 根目錄（Root directory） | 保留儲存庫根目錄。這一層要能找到 `check.mjs` 和 `wrangler.jsonc`，不要選 `public` |
| 建置指令（Build command） | `node check.mjs`，執行練習包檢查 |
| 部署指令（Deploy command） | `npx wrangler deploy`，發布設定檔指定的 `public` |
| 預覽建置（Preview builds） | 要先看稿再上線時啟用非正式分支建置，保留預覽指令 `npx wrangler preview` |

確認 `public` 是打算上線的內容，再儲存連線。若畫面提供立即部署選項，請先核對目標。若尚未啟動，下一步的推送會觸發建置。

## 2. 跟著做一次正式更新

1. 在 GitHub Desktop 確認目前分支是 `main`。按取得遠端更新（`Fetch origin`），若出現拉取（`Pull origin`）就先同步。
2. 在練習檔 `public/index.html` 搜尋「操場入口」，只改這四個字為「圖書館前廣場」，儲存。自己的作品也可直接換上同檔名的海報。
3. 回到 `Changes`，確認差異，摘要寫「活動地點改到圖書館前廣場」，按 `Commit to main`，再按 `Push origin`。**這次推送會更新正式網站。**
4. 在專案的建置紀錄找這次提交，展開記錄確認看到「網站檔案檢查通過」和部署成功。再到「部署」核對生效版本。
5. 用手機無痕視窗開原網址，按「查看地點」，應看到「圖書館前廣場」。若有品牌網址，也開一次確認。

## 3. 客戶想先看稿，再決定是否發布

分支（Branch）讓你從現在的版本分出一份草稿。先確認非正式分支的預覽建置已啟用，再做以下操作。

1. 從最新的 `main` 開始，按 `Current branch` → `New branch`，輸入 `poster-v2`，建立分支後再改海報。
2. 提交到 `poster-v2`，第一次按發布分支（`Publish branch`），後續改稿按 `Push origin`。
3. 在 GitHub Desktop 選建立合併請求（`Create Pull Request`），在 GitHub 確認目標為 `main`，來源為 `poster-v2`，再建立請求。
4. 在 Cloudflare 的建置結果或合併請求留言開啟實際預覽網址。若沒有連結，先看建置結果和預覽設定。**未設定存取限制的預覽可能公開**，保密提案先檢查 [訪客權限](./03A_Workers控制台.md)。
5. 看稿通過才按合併（`Merge pull request`）並確認。合併會更新 `main`，觸發正式部署。回到 GitHub Desktop 切回 `main`，按 `Fetch origin` 和 `Pull origin`。

> **試試檢查能否攔住錯誤**　只在練習用草稿分支，把 `public/index.html` 暫改為 `home.html`，提交並推送。檢查應顯示「缺少首頁或首頁空白」，正式網址仍能開啟。把檔名改回來，再次提交推送，確認通過後才合併。

## 哪一步出了問題？

| 現象 | 先檢查 |
| --- | --- |
| 看不到私人儲存庫 | GitHub 授權是否包含這個帳號與儲存庫。組織專案可能需要管理者批准。 |
| 只有提交紀錄，沒有建置 | 是否已推送、推到哪個分支、該分支有沒有開啟建置。 |
| 找不到 `check.mjs` 或自動產生其他設定 | 檢查儲存庫首頁是否直接看到兩個設定檔，避免多包一層或存成 `.txt`。 |
| 網站名稱不符 | 比對控制台專案名稱和設定檔 `name`，修正後提交並推送。 |
| 建置成功卻看不到新版 | 確認這次是正式部署或草稿預覽，核對網址、分支和部署紀錄。 |
| 正式網站出錯 | 先 [回復穩定版本](./03B_更新與回復版本.md)，再修正 GitHub 內容，避免下次推送重現。 |

官方參考：[連接現有 Worker](https://developers.cloudflare.com/workers/ci-cd/builds/) · [建置與預覽指令](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [GitHub 整合](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/) · [GitHub Desktop 分支操作](https://docs.github.com/en/desktop/making-changes-in-a-branch/managing-branches-in-github-desktop)

[⬅️ 上一章　版本管理](./05_GitHub_Desktop版本管理.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　功能與用量 ➔](./07_Workers功能與用量.md)
