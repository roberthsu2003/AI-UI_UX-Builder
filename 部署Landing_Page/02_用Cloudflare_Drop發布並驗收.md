# 備用教學　用 Cloudflare Drop 發布並驗收

**學習進度** ｜ [01 準備網站檔案](./01_在Antigravity預覽並整理網站檔案.md) ｜ **02 Cloudflare 備用路線** ｜ [03 手機驗收](./03_手機驗收與繳交.md) ｜ [回總覽](./README.md)

已用 Netlify 發布的同學可以跳過本篇。準備好上一章的發布資料夾，就可以拿到公開網址。這一章會完成三件事：上傳作品、把網站認領到自己的 Cloudflare 帳號、請同學從手機實際操作。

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

認領後，請用公開網址完成 [第 03 章的手機測試與繳交](./03_手機驗收與繳交.md)。

如果修改後重新透過 Cloudflare Drop 上傳，請重新認領並核對新網址。若網址有變，記得同步更新作業連結。

[⬅️ 上一章　準備檔案](./01_在Antigravity預覽並整理網站檔案.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　手機驗收 ➔](./03_手機驗收與繳交.md)
