# 讓同學用手機打開你的活動頁面（Landing Page）

這一課要把電腦上的作品變成一個公開網址。以校園市集為例，同學收到連結後，不用登入就能看到活動資訊，按「查看地點」就能開啟正確的地圖。

**已經有可發布的網站資料夾？** [直接用 Netlify Drop 上架 ➔](./02_用Netlify_Drop發布.md)

![準備網站資料夾、登入 Netlify 拖曳發布、用手機測試公開網址](./images/netlify-flow.svg)

## 從你目前的進度開始

| 你手上有什麼？ | 從這裡開始 | 完成時會看到什麼？ |
| --- | --- | --- |
| Google Stitch 匯出檔或還在修改的專案 | [01　整理檔案與預覽](./01_在Antigravity預覽並整理網站檔案.md) | 一個可以整包上傳的資料夾 |
| 已整理好的網站或 Vite 打包結果 | [02　用 Netlify Drop 發布](./02_用Netlify_Drop發布.md) | 一個結尾為 `.netlify.app` 的網站網址 |
| 已有公開網址，使用任何平台都可以 | [03　手機驗收與繳交](./03_手機驗收與繳交.md) | 同學能獨立完成指定任務 |

> **適用範圍**　活動頁、作品集、產品介紹頁等靜態網站（Static Site）。報名按鈕可以連到 Google 表單。如果網站需要自行處理登入或儲存資料，還要另外安排後端服務（Backend Service）。

## 選修與備用平台

**只選一種發布方式就好。** 已用 Cloudflare 上線的同學可以直接做第 03 章。

- 已有 Cloudflare 帳號，或想先預覽再認領作品，請看 [Cloudflare Drop 備用教學](./02_用Cloudflare_Drop發布並驗收.md)。
- 想讓 GitHub 上的程式碼更新時自動發布，請看 [GitHub Pages 自動部署](./02_用GitHub_Actions部署到GitHub_Pages.md)。
- 想從頭練習開發，可先讀 [建立 React 活動頁面](./01_建立React_Landing_Page並本機執行.md)。已有網站的同學可以跳過。

## 📊 上線之後：用 Microsoft Clarity 觀察真實使用行為（選用）

如果想了解訪客在哪裡點擊或停止捲動，請先告知訪客會蒐集哪些使用資料，再參考 [Microsoft Clarity 教學](../如何評估現有的網站/README.md#-補充用-microsoft-clarity-看見真實使用者的行為)。

[⬅️ 返回主目錄](../README.md) ｜ [開始第 01 章 ➔](./01_在Antigravity預覽並整理網站檔案.md)
