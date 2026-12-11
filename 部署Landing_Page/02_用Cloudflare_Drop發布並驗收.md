# 第二章　用 Cloudflare Drop 發布並驗收

**學習進度** ｜ [01 準備網站檔案](./01_在Antigravity預覽並整理網站檔案.md) ｜ **02 發布並驗收** ｜ [回總覽](./README.md)

準備好上一章的發布資料夾，就可以拿到公開網址。這一章會完成三件事：上傳作品、把網站認領到自己的 Cloudflare 帳號、請同學從手機實際操作。

![上傳後先取得臨時預覽，按 Claim 並登入 Cloudflare 完成認領，再用手機驗收公開網址](./images/cloudflare-drop-flow.svg)

## 1. 拖曳上傳網站

1. 打開 [Cloudflare Drop](https://www.cloudflare.com/drop/)。
2. 把發布資料夾拖到上傳區，也可以選擇包含網站檔案的 `.zip`。資料夾或壓縮檔的最外層應有 `index.html`。
3. 上傳完成後，開啟畫面上的 `workers.dev` 臨時預覽網址。確認首頁、圖片及主要按鈕都能正常顯示與操作。

## 2. 認領網站並保存公開網址

1. 回到 Cloudflare Drop 的上傳結果頁，點 `Claim` 認領網站。
2. 登入原有的 Cloudflare 帳號，或依畫面指示建立帳號並驗證電子郵件。請在畫面倒數結束前完成所有認領步驟。
3. 開啟認領完成後顯示的網站網址。用無痕視窗再打開一次，確認訪客不用登入就能看到網站，再把網址貼到作業的 `README.md`。

> [!IMPORTANT]
> **交作業時貼訪客用的網站網址**。`Claim` 的連結是用來把網站加入自己帳號的，不要把它交給同學。臨時預覽逾期時，重新上傳並完成認領。 [Cloudflare Drop 操作畫面](https://developers.cloudflare.com/changelog/post/2026-07-08-cloudflare-drag-and-drop/) · [Cloudflare 認領說明](https://developers.cloudflare.com/workers/platform/claim-deployments/#claim-the-account)

## 3. 請同學用手機完成一個任務

先在桌機開一次公開網址，再把它傳給同學。只告訴對方要完成的任務，讓對方自己找操作入口，例如「找到活動地點並開啟地圖」或「從首頁找到報名入口」。

- [ ] 同學用自己的手機開得了網址，畫面沒有白畫面或破圖。
- [ ] 同學能讀到關鍵資訊，並點到正確的按鈕或連結。
- [ ] 如果同學卡住，記下卡在哪個畫面，回到 Antigravity 修正，再用上線版本重測。

**繳交** ｜ 在專案的 `README.md` 放上驗收過的公開網址。完整交付物請見 [期末專案](../期末專案/README.md#繳交方式)。

## 常見問題

| 遇到的狀況 | 怎麼處理 |
| :--- | :--- |
| 網站找不到首頁或只有白畫面 | 確認上傳的是最外層就看得到 `index.html` 的發布資料夾。React + Vite 請重跑打包，並以 `dist/` 的本機預覽結果交叉檢查。 |
| 本機有圖，上線後卻破圖 | 請 Antigravity 檢查圖片有沒有一起放進發布資料夾，並核對路徑和檔名大小寫。 |
| 改完本機網站，公開網址仍是舊版 | 重新整理發布資料夾，React + Vite 要重新打包。課堂實作可再拖曳發布並認領新版，開啟新版網址驗收後再更新作業連結。需要持續更新同一網址時，可走 [GitHub Pages 選修](./README.md#選修與備用平台)。 |

---

[⬅️ 上一章　準備網站檔案](./01_在Antigravity預覽並整理網站檔案.md) ｜ [🏠 回總覽](./README.md) ｜ [前往期末專案 ➔](../期末專案/README.md)
