# 第一次用 Cloudflare 發布校園市集

[總覽](./README.md) ｜ [確認檔案](./01_確認上傳資料夾.md) ｜ **首次發布** ｜ [手機驗收](./03_手機驗收.md)

這一章要把電腦上的校園市集變成一個同學也能開啟的網址。先解開 [校園市集練習包](./workers-starter.zip)，確認打開 `public` 資料夾就能看到 `index.html`。這個練習使用免費方案即可。

> **已經發布過同一件作品？** 請直接到 [第 05 章更新原網站](./05_更新與回復版本.md)，沿用原本的網址。

## 步驟 1　登入控制台，建立應用程式

登入 [Cloudflare 控制台](https://dash.cloudflare.com/)。第一次使用請先註冊，依提示完成電子郵件驗證。

- **① 找到作品清單**　確認左上角的帳戶，展開左側「運算」，選「Workers 和 Pages」（`Workers & Pages`）。
- **② 建立新作品**　按右上角「建立應用程式」（`Create application`）。第一次使用時，清單可能是空的。

![首次發布入口。先選左側的 Workers 和 Pages，再按右上角的建立應用程式](./images/worker-first-upload.svg)

若畫面顯示「找不到事件」或要求購買服務，先回到左側的「Workers 和 Pages」。

## 步驟 2　選擇上傳方式，拖入網站資料夾

在建立畫面選「上傳靜態檔案」（`Upload your static files`）。這次使用電腦裡的檔案，可以略過連接 GitHub 和選擇範本。

把整個 **`public` 資料夾** 拖進上傳區。只拖首頁會漏掉圖片、樣式和互動程式。外層的 `check.mjs` 和 `wrangler.jsonc` 留在電腦裡。

![解開練習包後，只拖曳 public 資料夾。上傳內容包含首頁、樣式檔、程式檔和四張插畫](./images/cloudflare-drop-flow.svg)

## 步驟 3　確認名稱，按「部署」

確認畫面上的網站名稱。可以保留系統提供的名稱，也可以在欄位允許編輯時改成容易辨識的名稱，例如 `campus-market`。記下最後使用的名稱，按「部署」（`Deploy`），等畫面顯示部署完成。

## 步驟 4　按「造訪」，複製作品網址

回到「Workers 和 Pages」，點進剛才記下的作品名稱。按右上角「造訪」（`Visit`），看到橘貓海報後，從瀏覽器網址列複製完整網址。

![按造訪開啟校園市集，複製作品分頁的完整網址。含有 dash.cloudflare.com 的管理頁請自己保留](./images/worker-share-url.svg)

延伸閱讀　[Cloudflare 靜態網站資源](https://developers.cloudflare.com/workers/static-assets/) · [平台提供的網站網址](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)

[⬅️ 上一章　確認檔案](./01_確認上傳資料夾.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　手機驗收 ➔](./03_手機驗收.md)
