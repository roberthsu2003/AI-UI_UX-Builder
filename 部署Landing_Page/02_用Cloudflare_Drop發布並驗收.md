# 02B　用 Cloudflare Drop 發布網站

[總覽](./README.md) ｜ [01 確認檔案](./01_確認上傳資料夾.md) ｜ **02B Cloudflare** ｜ [03 確認上線](./03_手機驗收.md)

先上傳網站檢查畫面，再把網站認領到自己的 Cloudflare 帳號。請準備好能收取驗證信的電子郵件地址。

![上傳後先取得臨時預覽，按 Claim 並登入 Cloudflare 完成認領，再用手機驗收公開網址](./images/cloudflare-drop-flow.svg)

## 1. 拖曳上傳網站

1. 打開 [Cloudflare Drop](https://www.cloudflare.com/drop/)。
2. 把發布資料夾拖到上傳區，也可以選擇包含網站檔案的 `.zip`。資料夾或壓縮檔的最外層應有 `index.html`。
3. 上傳完成後，開啟畫面上的 `workers.dev` 臨時預覽網址。確認首頁、圖片及主要按鈕都能正常顯示與操作。

## 2. 認領網站並保存公開網址

1. 回到 Cloudflare Drop 的上傳結果頁，點 `Claim` 認領網站。
2. 登入原有的 Cloudflare 帳號，或依畫面指示建立帳號並驗證電子郵件。請在畫面倒數結束前完成所有認領步驟。
3. 開啟認領完成後顯示的網站網址。用無痕視窗再打開一次，確認訪客不用登入就能看到網站，再保存這個公開網址。

> [!IMPORTANT]
> **分享訪客用的網站網址**。`Claim` 的連結是用來把網站加入自己帳號的，不要把它交給同學。臨時預覽逾期時，重新上傳並完成認領。 [Cloudflare Drop 操作畫面](https://developers.cloudflare.com/changelog/post/2026-07-08-cloudflare-drag-and-drop/) · [Cloudflare 認領說明](https://developers.cloudflare.com/workers/platform/claim-deployments/#claim-the-account)

## 3. 確認公開網址

認領後，請用公開網址完成 [第 03 章的手機測試](./03_手機驗收.md)。

如果修改後重新透過 Cloudflare Drop 上傳，請重新認領並核對新網址。若網址有變，記得把新連結分享給同學。

[⬅️ 上一章　準備檔案](./01_確認上傳資料夾.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　確認上線 ➔](./03_手機驗收.md)
