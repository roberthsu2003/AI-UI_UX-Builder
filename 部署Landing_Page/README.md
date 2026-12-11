# 部署活動頁面（Landing Page）

把 Google Stitch 的原型整理成真的網站，發布後拿公開網址請同學用手機操作。全班用 Antigravity App 管理專案，再用 Cloudflare Drop 拖曳發布。

- **適合的作品**：活動頁、作品集、產品介紹頁，或能在瀏覽器裡完成操作的前端作品。
- **開始前準備**：Google Stitch 匯出的網站檔案，或已在 Antigravity App 開啟的專案。登入或註冊 Cloudflare 帳號即可認領作品。
- **期末成果**：一個在未登入狀態下也能打開的公開網址。同學能用它完成你指定的操作，例如找到活動地點或前往報名入口。

![Google Stitch 原型交給 Antigravity 整理與預覽，將發布檔案拖進 Cloudflare Drop，認領後用手機驗收](./images/deploy-overview.svg)

## 章節導覽

| 進度 | 章節 | 完成後手上有什麼 |
| :--- | :--- | :--- |
| 01 必做 | [在 Antigravity 預覽並整理網站檔案](./01_在Antigravity預覽並整理網站檔案.md) | 一份檢查過桌機與手機版面、可以上傳的網站資料夾 |
| 02 必做 | [用 Cloudflare Drop 發布並驗收](./02_用Cloudflare_Drop發布並驗收.md) | 一個已認領、通過手機操作驗收的公開網址 |

**快速開始** ｜ [從 Stitch 匯出接到第一章](./01_在Antigravity預覽並整理網站檔案.md) ｜ [已有發布資料夾，直接上線](./02_用Cloudflare_Drop發布並驗收.md)

## 選修與備用平台

| 平台 | 適用情境 |
| :--- | :--- |
| GitHub Pages（選修） | 想保留修改紀錄，之後更新同一個網站。純 HTML 網站可 [從分支發布](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-from-a-branch)。React + Vite 專案可接續 [用 GitHub Actions 自動部署](./02_用GitHub_Actions部署到GitHub_Pages.md)。 |
| Render（教師備用） | 教師已在用 Render 管理課堂專案時，可將 GitHub 儲存庫接到靜態網站（Static Site）。[Render 靜態網站文件](https://render.com/docs/static-sites) |
| Google AI Studio（延伸） | 在 Google AI Studio 裡製作的 Gemini 應用，可從 `Publish` 發布到 Cloud Run。[Google AI Studio 發布文件](https://aistudio.google.com/docs/aistudio-deploying) |

需要從頭建立 React 專案，可先讀 [建立 React 活動頁面並在本機執行](./01_建立React_Landing_Page並本機執行.md)。

## 📊 上線之後：用 Microsoft Clarity 觀察真實使用行為（選用）

網站上線後，可以用 Microsoft Clarity 觀察訪客的點擊和捲動，作為改版時的參考。啟用前先讓訪客知道網站會蒐集使用行為資料。操作方式見 [用 Microsoft Clarity 看見真實使用者的行為](../如何評估現有的網站/README.md#-補充用-microsoft-clarity-看見真實使用者的行為)。

---

[⬅️ 返回主目錄](../README.md)
