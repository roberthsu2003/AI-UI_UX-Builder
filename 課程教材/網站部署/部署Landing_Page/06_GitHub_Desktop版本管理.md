# 用 GitHub Desktop 保存每一次改稿

[總覽](./README.md) ｜ [手動更新](./05_更新與回復版本.md) ｜ **版本管理** ｜ [自動部署](./07_Workers自動部署.md)

把「市集最終版」「市集最終版改二」改成一份有歷史紀錄的網站。這章只做兩件事，先在電腦留下能辨認的版本，再同步到 GitHub。下一章才讓它自動上線。

## 改了檔案，哪裡看得到？

![GitHub Desktop 操作示意，左邊檢查檔案，右邊看差異，提交後推送](./images/desktop.svg)

| 你想做什麼 | 用哪個功能 | 結果 |
| --- | --- | --- |
| 把網站集中在一個地方 | 儲存庫（Repository） | 一份資料夾連同它的版本紀錄。 |
| 留下「地點改到圖書館」這一版 | 提交（Commit） | 電腦上多了一筆紀錄，GitHub 還沒收到。 |
| 讓團隊收到新版本 | 推送（Push） | GitHub 上的儲存庫收到本機提交。 |
| 收下同事的新版本 | 拉取（Pull） | 將遠端變更整合到電腦上的分支。 |
| 另做一款海報給客戶挑 | 分支（Branch） | 可在草稿分支改稿，保留正式分支的內容。 |
| 回頭查哪次改了地點 | 歷史紀錄（History） | 點一筆提交，查看修改摘要和檔案差異。 |

> **第一次練習**　先確認你能在 GitHub 看見自己的檔案。下一章接上 Cloudflare 後，推送才會觸發網站更新。

## 建立放網站的資料夾

<details>
<summary>已經有 GitHub 儲存庫？從這裡開始</summary>

選檔案（`File`）→ 複製儲存庫（`Clone repository`），選取專案與存放位置。已有本機副本時，直接選取原專案。若已有發布設定，請先核對用途，避免覆蓋。可跳到下方「放入練習包與自己的作品」，完成提交後直接推送。

</details>


1. 準備 [GitHub 帳號](https://github.com/)，安裝 [GitHub Desktop](https://desktop.github.com/)，選擇登入（`Sign in to GitHub.com`）。在瀏覽器完成授權，回到應用程式確認姓名與提交使用的電子郵件。
2. 選檔案（`File`）→ 新增儲存庫（`New repository`）。
3. 名稱（`Name`）填 `campus-market`。本機路徑（`Local path`）選擇放專案的上層，例如「文件」。應用程式會建立「文件／campus-market」。
4. 勾選建立說明檔（`Initialize this repository with a README`），按建立（`Create repository`）。確認上方目前分支（`Current branch`）是 `main`。若名稱不同，記下實際名稱，下一章要選同一個。
5. 從儲存庫選單（`Repository`）選「在 Finder 顯示」或「在檔案總管顯示」（`Show in Finder`／`Show in Explorer`）。

## 放入練習包與自己的作品

[下載網站練習包](./workers-starter.zip)（在 GitHub 檔案頁按下載原始檔 `Download raw file`）。解壓縮後，把裡面的三個項目放進剛建立的資料夾。不要把外層資料夾再包進去。

```text
campus-market/
├── README.md           專案說明
├── check.mjs           上線前自動檢查
├── wrangler.jsonc      指定要更新哪個網站
└── public/             唯一會發布的資料夾
    ├── index.html      首頁內容與結構
    ├── style.css       配色、字級與響應式排版
    ├── script.js       攤位類別篩選
    └── images/         市集主視覺與攤位插畫
```

- **先用範例練習**　用瀏覽器開啟 `public/index.html`，按「查看地點」會看到「操場入口」。若還沒有練習用的網站，依照 [Cloudflare 控制台發布教學](./02_用Cloudflare_Drop發布並驗收.md) 登入後只上傳 `public` 資料夾，確認作品出現在「Workers 和 Pages」清單中。
- **接手已上線的作品**　先備份，再把 `public` 裡的範例換成自己網站的完整內容。確認首頁直接位於 `public/index.html`，圖片和樣式也要帶齊。若漏換，下一章可能會把正式網站換成校園市集。

### 只改一個名稱，指定現有的網站

在 Cloudflare「Workers 和 Pages」點進目標專案，複製頁首的網站名稱。例如平台網址是 `market.studio.workers.dev`，名稱是 `market`。用純文字編輯器開啟 `wrangler.jsonc`，只將 `replace-with-worker-name` 換成實際名稱。保留雙引號與原副檔名。不要填網址、帳戶名稱或品牌網域。

## 先保存，再同步

| 在 GitHub Desktop 操作 | 完成後要看到什麼 |
| --- | --- |
| 選變更（`Changes`），逐一查看檔名和右側差異 | 只有預期變更。綠色是新增，紅色是移除。若出現私人資料，先移出專案。 |
| 在摘要（`Summary`）填「加入市集首頁與發布設定」，按提交（`Commit to main`） | 歷史（`History`）多了一筆本機紀錄。此時 GitHub 還沒收到。 |
| 首次按發布儲存庫（`Publish repository`），確認擁有者，保留私人選項（`Keep this code private`），再確認發布 | 選儲存庫（`Repository`）→ 在 GitHub 查看（`View on GitHub`），確認有 `public`、檢查程式和部署設定檔。 |
| 之後每次改稿，提交後按推送（`Push origin`） | GitHub 上出現相同摘要。接好下一章的自動部署後，推送到正式分支才會觸發正式更新。 |

> **私人儲存庫只限制誰能讀取原始檔。** 網站是否公開由 Cloudflare 管理。`public` 裡的檔案要當成訪客可以讀取的內容，請勿放入金鑰或客戶資料。

[GitHub Desktop 官方入門圖解](https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop) · [練習包原始檔](./workers-starter/)

[⬅️ 上一章　手動更新](./05_更新與回復版本.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　自動部署 ➔](./07_Workers自動部署.md)
