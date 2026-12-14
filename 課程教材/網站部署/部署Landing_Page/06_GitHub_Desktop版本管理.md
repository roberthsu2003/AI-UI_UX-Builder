# 06｜建立 GitHub 版本管理環境

[總覽](./README.md) ｜ [05 手動更新](./05_更新與回復版本.md) ｜ **06 版本管理** ｜ [07 部署設定](./07_Workers自動部署.md)

教室電腦裏的海報換好了，還要再到 Cloudflare 上傳一次嗎？

**設定好自動部署後，只要把改稿推送到 GitHub，Cloudflare 就會自動更新網站。** 發布成功後，客戶用原本的網址就能看到新版。

![本機用 GitHub Desktop 提交並推送，雲端的 GitHub 儲存庫收到正式版本後，Cloudflare 自動發布到原網址](./images/classroom-deploy.svg)

**本章先把作品從電腦送到 GitHub。** [第 07 章](./07_Workers自動部署.md) 再把 GitHub 和 Cloudflare 連起來。連好之前，推送只會更新 GitHub。

| 你做的動作 | 哪裡看得到新版？ |
| --- | --- |
| 提交（Commit） | 本機電腦。Git 替這次改稿留下一筆紀錄。 |
| 推送（Push） | 雲端的 GitHub 儲存庫（Repository）。換電腦也能取回這一版。 |
| 開啟原網址驗收 | Cloudflare 部署成功後，訪客就能看到更新的海報、文案和圖片。 |

## 準備｜沿用前面已發布的作品

找出你上次上傳到 Cloudflare 的網站資料夾，開啟 `index.html`，比對線上版本的海報、文字和圖片。確認是最新稿後，就用這份作品開始管理版本。

沿用校園市集時，只取前面上傳過的 `public`，不用帶入外層檔案。若自己的專案已經有 `public` 資料夾，直接開啟原專案即可。若手邊只有上次上傳的 `public`，可以把整個資料夾放進 `campus-market/landing-page/`，保留裡面的檔案和圖片位置。

```text
campus-market/                  ← 用 GitHub Desktop 管理整個專案
└── landing-page/               ← 這次要發布的網站
    └── public/                 ← 前面上傳的資料夾
        ├── index.html
        ├── style.css
        ├── script.js
        └── images/
```

若 `public` 就在專案最外層，後續路徑省略 `landing-page/`，第 07 章的根目錄選 `/`。

## 1｜讓人工智慧（AI）助理安裝 Git 並設定作者

用能操作本機電腦的助理（例如 Codex）開啟整個 `campus-market` 資料夾。Git 會在每筆改稿紀錄上標出作者，讓你日後知道是誰改的。

### 提示詞 1｜檢查並安裝 Git

> 請檢查這台電腦有沒有安裝 Git。如果沒有，請幫我安裝。完成後請告訴我 Git 的版本。

### 提示詞 2｜只設定目前專案的作者資料

把 `xxxx` 換成你的名字，`xxxxx` 換成你的 [GitHub 提交信箱](https://github.com/settings/emails)。

> 請只在目前專案設定 `user.name` 為 `xxxx`、`user.email` 為 `xxxxx`。如果專案還沒初始化 Git，請先幫我初始化。完成後請告訴我這兩項設定的實際值。

教室電腦由多人共用，所以只設定目前的專案。確認助理回報的名字與信箱都是自己的，再進行下一步。

## 2｜在 GitHub 建立完全空白的儲存庫（Repository）

1. 開啟 [建立儲存庫](https://github.com/new)，填寫基本資料。
   - 擁有者（`Owner`）選自己的帳號。
   - 儲存庫名稱（`Repository name`）填入 `campus-market`。
   - 可見度（`Visibility`）建議選私人（`Private`）。

2. 保持儲存庫空白。
   - 新增說明檔（`Add README`）保持關閉。
   - 忽略清單（`Add .gitignore`）選「無」。
   - 授權條款（`Add license`）選「無」。

3. 按建立（`Create repository`），複製儲存庫網址。
   - 找到快速設定（`Quick setup`）區塊。
   - 選擇 `HTTPS`。
   - 複製以 `.git` 結尾的網址，下一步會用到。

**為什麼要全空？** 第一筆提交要從教室電腦送出。若 GitHub 已有檔案，先核對儲存庫，不要強制推送。

## 3｜讓助理連接現有資料夾並首次推送

這次要讓助理知道**從哪裡傳、傳到哪裡、要傳什麼**。來源是剛才開啟的專案，目的地是上一步複製的儲存庫網址。

**先把上一步複製的網址貼到提示詞第一行，取代整段 `【貼上儲存庫網址】`。** 網址看起來會像 `https://github.com/你的帳號/campus-market.git`。

```text
GitHub 儲存庫網址：【貼上儲存庫網址】

請把目前專案連到上面的空白儲存庫。
請先檢查要上傳的檔案，排除私人資料和金鑰。
再將網站第一次提交並推送到 main。
完成後，請告訴我去哪裡查看上傳結果。
```

若需要登入，請在瀏覽器完成授權，不要把密碼貼給助理。

**如何確認？** 在 GitHub 重新整理儲存庫頁面，打開 `public` 確認首頁和圖片都在。記下最新一筆提交的摘要，下一步會用到。

## 4｜安裝 GitHub Desktop，加入原本的資料夾

上一步已經把作品推送到 GitHub。現在只要告訴 GitHub Desktop **作品在這台電腦的哪個資料夾**，就能查看改稿紀錄，日後也能直接用按鈕提交和推送。

### ① 安裝並登入

1. 前往 [GitHub Desktop 下載頁面](https://desktop.github.com/)，下載並安裝應用程式。
2. 開啟 GitHub Desktop，選擇登入（`Sign in to GitHub.com`）。
3. 在瀏覽器完成授權。
   - 確認登入的是剛才建立儲存庫的 GitHub 帳號。
   - 若瀏覽器詢問是否開啟 GitHub Desktop，選擇開啟。

### ② 加入教室電腦上的原始資料夾

1. 開啟檔案選單（`File`）。
   - 選擇加入本機儲存庫（`Add Local Repository…`）。
2. 選取第 1 步交給助理管理的專案資料夾。
   - 本例選 **`campus-market`**。
   - 選到這一層就可以停下來，不用再點進 `landing-page` 或 `public`。
3. 確認路徑後，按加入（`Add Repository`）。

![選取最外層的 campus-market，讓 GitHub Desktop 管理整個專案](./images/desktop-folder.svg)

> **畫面提示建立新儲存庫？** 先取消，核對選取的資料夾是否與第 1 步相同。教室電腦已有作品，回家第一次下載時才需要用 [複製儲存庫（Clone repository）](./07B_回家接續編輯.md)。

### ③ 確認加入的是同一份作品

| 在 GitHub Desktop 看哪裡？ | 應該看到什麼？ |
| --- | --- |
| 目前儲存庫（`Current repository`） | 專案名稱是 `campus-market`。 |
| 目前分支（`Current branch`） | 保持 `main` 即可。 |
| 歷史紀錄（`History`） | 最新一筆摘要與上一步在 GitHub 看到的相同。 |

最後，選擇儲存庫（`Repository`）→ 在 GitHub 查看（`View on GitHub`）。如果瀏覽器打開的正是你剛才上傳作品的頁面，就完成了。

**換個作品試想一下。** 如果明天要把自己的作品集放上 GitHub，你會開啟哪個資料夾？要給助理哪個網址？上傳後要去哪裡確認？能回答這三個問題，就能用自己的話請助理完成。

官方參考　[推送現有專案](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) · [加入本機儲存庫](https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-a-repository-from-your-local-computer-to-github-desktop)

[⬅️ 上一章　手動更新](./05_更新與回復版本.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　部署設定 ➔](./07_Workers自動部署.md)
