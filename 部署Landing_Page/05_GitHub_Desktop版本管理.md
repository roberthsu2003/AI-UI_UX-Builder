# 05　用 GitHub Desktop 保存每一次改稿

[總覽](./README.md) ｜ [03B 手動更新](./03B_更新與回復版本.md) ｜ **05 版本管理** ｜ [06 自動部署](./06_Workers自動部署.md)

把「市集最終版」「市集最終版改二」改成一份有歷史紀錄的網站。這章只做兩件事，先在電腦留下能辨認的版本，再同步到 GitHub。下一章才讓它自動上線。

![GitHub Desktop 提交、推送到 GitHub，Workers Builds 檢查成功才發布](./images/deploy-overview.svg)

## 1. 建立放網站的資料夾

1. 準備 [GitHub 帳號](https://github.com/)，安裝 [GitHub Desktop](https://desktop.github.com/)，選擇登入（`Sign in to GitHub.com`）。在瀏覽器完成授權，回到應用程式確認姓名與提交使用的電子郵件。
2. 選檔案（`File`）→ 新增儲存庫（`New repository`）。儲存庫（Repository）就是能追蹤每次改動的專案資料夾。
3. 名稱（`Name`）填 `campus-market`。本機路徑（`Local path`）選擇放專案的上層，例如「文件」。應用程式會建立「文件／campus-market」。
4. 勾選建立說明檔（`Initialize this repository with a README`），按建立（`Create repository`）。確認上方目前分支（`Current branch`）是 `main`。若名稱不同，記下實際名稱，下一章要選同一個。
5. 從儲存庫選單（`Repository`）選「在 Finder 顯示」或「在檔案總管顯示」（`Show in Finder`／`Show in Explorer`）。

## 2. 放入練習包與自己的作品

[下載網站練習包](./workers-starter.zip)（在 GitHub 檔案頁按下載原始檔 `Download raw file`）。解壓縮後，把裡面的三個項目放進剛建立的資料夾。不要把外層資料夾再包進去。

```text
campus-market/
├── README.md           專案說明
├── check.mjs           上線前自動檢查
├── wrangler.jsonc      指定要更新哪個網站
└── public/             唯一會發布的資料夾
    └── index.html      市集練習首頁
```

- **先用範例練習**　用瀏覽器開啟 `public/index.html`，按「查看地點」會看到「操場入口」。若還沒有練習用的網站，用 [第 02 章](./02_用Cloudflare_Drop發布並驗收.md) 只上傳 `public` 資料夾，完成認領。請勿將整份練習包拖到 Drop。
- **接手已上線的作品**　先備份，再把 `public` 裡的範例換成自己網站的完整內容。確認首頁直接位於 `public/index.html`，圖片和樣式也要帶齊。若漏換，下一章可能會把正式網站換成校園市集。
- **已經有儲存庫**　可以從 `File` → `Clone repository` 複製既有 GitHub 專案。若原專案已有部署設定，請先核對用途，避免直接覆蓋。本練習只適用於已可直接發布的靜態資料夾。

### 只改一個名稱，指定現有的網站

在 Cloudflare「Workers 和 Pages」點進目標專案，複製頁首的網站名稱。例如平台網址是 `market.studio.workers.dev`，名稱是 `market`。用純文字編輯器開啟 `wrangler.jsonc`，只將 `replace-with-worker-name` 換成實際名稱。保留雙引號與原副檔名。不要填網址、帳戶名稱或品牌網域。

## 3. 先保存，再同步

| 在 GitHub Desktop 操作 | 完成後要看到什麼 |
| --- | --- |
| 選變更（`Changes`），逐一查看檔名和右側差異 | 只有預期變更。綠色是新增，紅色是移除。若出現私人資料，先移出專案。 |
| 在摘要（`Summary`）填「加入市集首頁與發布設定」，按提交（`Commit to main`） | 歷史（`History`）多了一筆本機紀錄。此時 GitHub 還沒收到。 |
| 首次按發布儲存庫（`Publish repository`），確認擁有者，保留私人選項（`Keep this code private`），再確認發布 | 在 `Repository` → `View on GitHub` 能看到 `public` 和兩個設定檔案。 |
| 之後每次改稿，提交後按推送（`Push origin`） | GitHub 上出現相同摘要。接好下一章的自動部署後，推送到正式分支才會觸發正式更新。 |

> **私人儲存庫只限制誰能讀取原始檔。** 網站是否公開由 Cloudflare 管理。`public` 裡的檔案要當成訪客可以讀取的內容，請勿放入金鑰或客戶資料。

[GitHub Desktop 官方入門圖解](https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop) · [練習包原始檔](./workers-starter/)

[⬅️ 上一章　手動更新](./03B_更新與回復版本.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　自動部署 ➔](./06_Workers自動部署.md)
