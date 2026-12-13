# 02　用 Netlify Drop 發布網站

[總覽](./README.md) ｜ [01 準備檔案](./01_在Antigravity預覽並整理網站檔案.md) ｜ **02 發布網站** ｜ [03 手機驗收](./03_手機驗收與繳交.md)

準備好 Netlify 帳號和網站資料夾就能開始。這條路線不需要建立 GitHub 儲存庫（Repository）。

## 第一次上架

1. 在電腦上 [登入 Netlify](https://app.netlify.com/login)。沒有帳號就先註冊。若有多個團隊，先切換到要管理作品的團隊。
2. 開啟 [Netlify Drop 上傳區](https://app.netlify.com/drop)。在電腦上找到發布資料夾，打開確認第一層有 `index.html`，再退回上一層。
3. 把**整個發布資料夾**拖進網頁。例如首頁在 `市集/dist/index.html`，就拖 `dist`。只拖首頁檔會漏掉圖片和樣式。
4. 等畫面出現結尾為 `.netlify.app` 的網站連結，點開它。看到自己的市集首頁後，複製瀏覽器網址列中的網址。

> **先分辨兩個網址**　`app.netlify.com/…` 是管理作品的地方，留給自己。像 `https://你的站名.netlify.app/` 這樣的網址才是給同學的。請複製實際產生的連結。

第一次發布成功後，直接去 [第 03 章測試公開網址](./03_手機驗收與繳交.md)。

## 改版時，怎麼保留原網址？

假設市集從操場改到圖書館，先修改原始專案中的地點和地圖連結，再照下面的步驟更新。

1. 重新整理發布資料夾。使用 Vite 的同學要重新執行 `npm run build`，確認新版已放進 `dist/`。
2. 登入 Netlify，從專案清單點進**原本的網站**。找到正式部署區（`Production deploys`），把更新後的完整資料夾拖進去。
3. 發布完成後，用第一次保存的網址開啟無痕視窗，確認文字和地圖都指向圖書館。

如果出現另一個站名，可能是建立了新專案。回到原專案重做第 2 步，就能繼續使用原網址。

[Netlify 官方圖解與操作說明](https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/)

[⬅️ 上一章　準備檔案](./01_在Antigravity預覽並整理網站檔案.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　手機驗收 ➔](./03_手機驗收與繳交.md)
