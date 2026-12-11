# 第一章　在 Antigravity 預覽並整理網站檔案

**學習進度** ｜ **01 準備網站檔案** ｜ [02 發布並驗收](./02_用Cloudflare_Drop發布並驗收.md) ｜ [回總覽](./README.md)

這一章接續 Google Stitch 的原型，把桌機和手機設計整理成同一個網站。完成後，你會知道哪個資料夾可以上傳，以及訪客打開後會看到什麼。

## 1. 在 Antigravity 開啟專案

1. 如果作品還在 Google Stitch，使用 `Export` 匯出 `.zip`，解壓縮後在 Antigravity App 開啟專案資料夾。有桌機和手機兩份匯出時，可參考 [合併桌機與手機版的操作範例](../Google_Stitch實戰與AI設計畫布/05_預覽匯出與交棒/README.md)。
2. 如果你已用 Antigravity 做過局部精修，直接開啟正在使用的專案，把最新版本當成發布起點。
3. 把下面的指令貼給 Antigravity。它會檢查專案需要哪一種發布方式，並回報你要上傳的資料夾。

```text
請檢查目前的專案，保留我已確認的 Google Stitch 版面與內容，整理成可上傳到 Cloudflare Drop 的純前端網站。
如果現有檔案是 HTML、CSS 和 JavaScript，請整理到一個發布資料夾，讓 index.html 位於該資料夾最外層，並帶齊圖片與樣式。
如果是 React + Vite，請使用現有設定執行打包，用打包結果開啟本機預覽，並回報輸出資料夾。
請檢查主要圖片、導覽連結與按鈕，回報本機預覽網址和上傳資料夾的完整路徑。請先在本機完成準備，等我驗收後再由我手動發布。
```

## 2. 找到要上傳的資料夾

![HTML 網站上傳包含 index.html 和圖片、樣式的發布資料夾。React 加 Vite 專案先打包，再上傳含有 index.html 的 dist 資料夾](./images/publish-files.svg)

| Antigravity 確認的專案類型 | 你要拿去上傳的東西 |
| :--- | :--- |
| HTML、CSS、JavaScript | Antigravity 整理好的發布資料夾，打開就看得到 `index.html`，以及頁面用到的圖片與樣式。 |
| React + Vite | 執行 `npm run build` 之後產生的輸出資料夾，預設叫 `dist/`。請 Antigravity 用 `npm run preview` 開啟打包後的版本。 [Vite 官方文件](https://vite.dev/guide/static-deploy.html#building-the-app) |

> [!TIP]
> **用首頁檔案確認層級**。例如 `my-event/dist/index.html` 表示要上傳 `dist/`。頁面要用到的圖片和樣式也要跟著這一層一起上傳。

## 3. 在本機做第一次驗收

開啟 Antigravity 回報的預覽網址，選桌機和手機寬度各看一次。需要切換畫面寬度時，可參考 [Antigravity 內建 Chrome 的操作](../Google_Stitch實戰與AI設計畫布/07_Antigravity內建Chrome視覺化局部精修/README.md)。

- [ ] 手機版的標題看得完，頁面可以往下捲動，內容沒有超出畫面。
- [ ] 桌機與手機版都看得到主要圖片和文字。
- [ ] 點一下最重要的按鈕，例如「查看活動地點」，能到正確的位置或開啟正確的連結。
- [ ] 打開要上傳的資料夾，第一層看得到 `index.html`，資料夾裡使用的是可公開的內容和圖片。

完成後，留著發布資料夾。下一章會把它上傳成任何人都能開啟的網站。

---

[🏠 回總覽](./README.md) ｜ [下一章　用 Cloudflare Drop 發布並驗收 ➔](./02_用Cloudflare_Drop發布並驗收.md)
