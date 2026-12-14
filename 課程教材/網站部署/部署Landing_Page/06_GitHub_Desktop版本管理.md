# 06｜用 GitHub Desktop 管理現有網站

[總覽](./README.md) ｜ [05 手動更新](./05_更新與回復版本.md) ｜ **06 版本管理** ｜ [06A 回家接續](./06A_回家接續編輯.md) ｜ [07 部署設定](./07_Workers自動部署.md)

教室裡已經有一份網站。這次要讓 Git 記錄它的每次修改，讓 GitHub 保存已推送的版本，再讓 Cloudflare 從指定資料夾發布網站。

![教室電腦用 GitHub Desktop 提交並推送到 GitHub，Cloudflare 在 landing-page 建置，只發布 public 的內容](./images/classroom-deploy.svg)

> **先分清楚兩個動作。** 提交（Commit）把版本留在這台電腦，推送（Push）才會把提交送到 GitHub。Cloudflare 不會把控制台裡的手動修改寫回 GitHub。

## 準備｜找出要管理的資料夾

本例用 `campus-market` 管理整個專案，其中 `landing-page` 是這次要部署的網站。請先備份作品。若上一章只上傳過網站檔案，請找回電腦上的原始檔。

1. 建立或開啟專案資料夾 `campus-market`，在裡面建立 `landing-page`。已有相同結構就沿用。
2. [下載網站練習包](./workers-starter.zip)（在 GitHub 按 `Download raw file`），解壓縮後將下圖中的三個項目放進 `landing-page`。要沿用自己的作品，請用完整網站取代範例的 `public` 內容，保留圖片與樣式的相對位置。
3. 在 Cloudflare 開啟練習用的 Worker，把 `wrangler.jsonc` 裡的 `replace-with-worker-name` 換成頁首名稱。例如 `market.studio.workers.dev` 填 `market`。還沒有網站就先依 [第 02 章](./02_用Cloudflare_Drop發布並驗收.md) 上傳 `public`。
4. 開啟 `landing-page/public/index.html` 核對內容。範例按「查看地點」會看到「操場入口」。

```text
campus-market/                  ← Git 與 GitHub Desktop 管理這一層
└── landing-page/               ← Cloudflare 在這一層執行指令
    ├── check.mjs               ← 檢查網站檔案
    ├── wrangler.jsonc          ← 指定 Worker 與發布資料夾
    └── public/                 ← 訪客能讀取的網站內容
        ├── index.html
        ├── style.css
        ├── script.js
        └── images/
```

若三個項目已直接放在專案最外層，可以維持原狀。後續檔案路徑省略 `landing-page/`，第 5 步的根目錄選 `/`。

## 1｜讓人工智慧（AI）助理安裝 Git 並設定作者

用能操作本機終端機的助理（例如 Codex）開啟 **整個 `campus-market` 資料夾**。登入 [GitHub](https://github.com/)，從 [電子郵件設定](https://github.com/settings/emails) 複製已驗證的信箱或 GitHub 提供的隱私信箱（`noreply`）。替換下方兩個方括號欄位後貼給助理。

```text
請直接在目前電腦執行以下工作，並用繁體中文回報結果。
1. 檢查作業系統與 git --version。若沒有 Git，請用適合本機的官方安裝方式安裝並驗證。
2. 確認目前資料夾是我開啟的專案。若上層已有 Git 儲存庫，或本專案已有提交或遠端連線，先停下來說明，不要覆寫。
3. 若尚未初始化，請在目前資料夾執行 git init -b main。
4. 僅在這個專案用 git config --local 設定 user.name 為「[作者名稱]」，
   user.email 為「[GitHub 提交信箱]」。不要修改全域設定。
5. 回報 Git 版本、儲存庫根目錄、目前分支和兩項本機設定值。先不要提交或推送。
```

確認根目錄結尾是 `campus-market`，分支（Branch）是 `main`。作者資料會寫進提交紀錄，登入 GitHub 則是另一個步驟。教室電腦若要求管理員權限，請由老師協助授權。

## 2｜在 GitHub 建立完全空白的儲存庫（Repository）

1. 開啟 [建立儲存庫](https://github.com/new)，擁有者（`Owner`）選自己的帳號，名稱（`Repository name`）填 `campus-market`，練習建議選私人（`Private`）。
2. 關閉新增說明檔（`Add README`），忽略清單（`Add .gitignore`）與授權條款（`Add license`）都選無。
3. 按建立（`Create repository`）。看到快速設定（`Quick setup`）後，選 `HTTPS` 並複製以 `.git` 結尾的網址。

**為什麼要全空？** 第一筆提交要從教室電腦送出。若 GitHub 已有檔案，先核對儲存庫，不要強制推送。

## 3｜讓助理連接現有資料夾並首次推送

回到同一個專案，把剛才複製的網址填進提示詞。這一步讓 GitHub 先收到網站，下一步才能在桌面程式看到完整紀錄。

```text
請將目前專案連接到 [貼上剛複製的 GitHub 網址]，並完成第一次推送。
1. 核對根目錄、main 分支、作者資料、git remote -v 和遠端是否全空。
   若遠端已有提交、網址不符或無法確認，請停止並說明。不要強制推送。
2. 若尚未設定 origin，用 git remote add origin 加入上述網址。
3. 檢查檔案，補齊 .gitignore，排除 .env、.dev.vars、相依套件與本機快取。
   只加入網站和必要設定。若發現金鑰、個資或不明檔案，先停下，不要印出秘密。
4. 檢查待提交清單，提交「加入市集首頁與部署設定」，執行 git push -u origin main。
5. 回報遠端網址、分支、最新提交摘要，並核對遠端 main 與本機提交識別碼相同。
需要登入時請引導我在瀏覽器完成授權，不要向我索取密碼或權杖。
```

重新整理 GitHub 頁面，點進 `landing-page`，確認能看到 `check.mjs`、`wrangler.jsonc` 和 `public`。若只看到快速設定畫面，請先讓助理檢查推送結果。

## 4｜安裝 GitHub Desktop，加入原本的資料夾

1. [下載並安裝 GitHub Desktop](https://desktop.github.com/)，選登入（`Sign in to GitHub.com`），在瀏覽器授權同一個帳號。
2. 選檔案（`File`）→ 加入本機儲存庫（`Add Local Repository…`），選取 **`campus-market`**，按加入（`Add Repository`）。
3. 確認目前分支（`Current branch`）是 `main`，歷史紀錄（`History`）有「加入市集首頁與部署設定」。選儲存庫（`Repository`）→ 在 GitHub 查看（`View on GitHub`），核對網址。

> 教室已經有本機副本，直接加入即可。若程式提示建立新儲存庫，先回頭核對第 1 步的根目錄。回家第一次下載才使用複製儲存庫（`Clone repository`）。

## 5｜讓原本的 Worker 只發布指定網站

在 [Cloudflare 控制台](https://dash.cloudflare.com/) 選 `Workers & Pages` → 原本的練習網站 → 設定（`Settings`）→ 建置（`Build`）→ 連接（`Connect`）。授權 GitHub，選自己的 `campus-market`。已連接者直接核對設定。

| 欄位 | 本例填法 | 作用 |
| --- | --- | --- |
| 正式分支（Production branch） | `main` | 從這個分支發布正式網站 |
| 根目錄（Root directory） | `/landing-page/` | 在設定檔與檢查程式所在的資料夾執行指令 |
| 建置指令（Build command） | `node check.mjs` | 檢查首頁與網站檔案 |
| 部署指令（Deploy command） | `npx wrangler deploy` | 依 `wrangler.jsonc` 的 `assets.directory` 發布 `./public` |

確認內容後再儲存，連接時可能立即發布。若只想讓這個子資料夾的異動觸發建置，在建置監控路徑（`Build watch paths`）的包含路徑（`Include paths`）將預設的 `*` 換成 `landing-page/*`。網站放最外層時保留預設值。

> **根目錄決定在哪裡執行指令，監控路徑決定何時執行。** 私人儲存庫也能發布公開網站，請勿把私人資料放進 `public`。需要逐欄核對時可跳到 [第 07 章](./07_Workers自動部署.md)。

## 6｜用 GitHub Desktop 更新網站

![在變更清單確認差異，提交到 main 後推送到 GitHub](./images/desktop.svg)

1. **開始前先同步。** 在 `main` 按取得更新（`Fetch origin`），出現拉取（`Pull origin`）就按下。確認沒有未完成的變更。
2. **修改並儲存。** 在 `landing-page/public/index.html` 把「操場入口」改成「圖書館前廣場」。
3. **提交到本機。** 在變更（`Changes`）檢查紅色刪除與綠色新增內容。摘要（`Summary`）填「市集移到圖書館前廣場」，按 `Commit to main`。
4. **推送到 GitHub。** 按 `Push origin`，到 GitHub 確認最新提交摘要。若只做上一步，回家就看不到這次改稿。
5. **驗收上線結果。** 到原 Worker 查看部署紀錄（`Deployments`）。成功後開正式網址，按「查看地點」，確認顯示「圖書館前廣場」。

離開共用電腦前，先確認推送成功，再登出 GitHub Desktop、瀏覽器和助理帳號。依教室規定清除本機儲存的登入憑證。登出後，電腦上的專案檔案仍會保留。

官方參考　[推送現有專案](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) · [加入本機儲存庫](https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-a-repository-from-your-local-computer-to-github-desktop) · [監控路徑](https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/)

[⬅️ 上一章　手動更新](./05_更新與回復版本.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　回家接續編輯 ➔](./06A_回家接續編輯.md)
