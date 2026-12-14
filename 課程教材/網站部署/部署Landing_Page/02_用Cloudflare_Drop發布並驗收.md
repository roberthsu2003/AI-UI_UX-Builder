# 從 Cloudflare 控制台發布網站

[總覽](./README.md) ｜ [確認檔案](./01_確認上傳資料夾.md) ｜ **拖曳發布** ｜ [確認上線](./03_手機驗收.md)

這一章要讓同學用手機打開你的校園市集。先把練習包解開，準備好上一章的 `public` 資料夾。這個練習使用免費方案即可。

## 先看作品清單

1. 登入 [Cloudflare 控制台](https://dash.cloudflare.com/)。第一次使用請先註冊，依畫面提示完成電子郵件驗證。
2. 確認左上角的帳戶，展開左側「運算」，選「Workers 和 Pages」（`Workers & Pages`）。
3. **第一次發布**，按清單右上方的「建立應用程式」（`Create application`）。**已經看到自己的作品**，直接點作品名稱。要換稿請看 [更新原網站](./05_更新與回復版本.md)。

![控制台示意圖。左側選 Workers 和 Pages，第一次發布按建立應用程式，改稿點原作品](./images/drop-result.svg)

> 若看到「找不到事件」或「購買」，請先看左側選單。回到「Workers 和 Pages」就能找到作品清單，不用開通其他服務。

## 上傳校園市集

![登入控制台，建立應用程式，上傳整個 public 資料夾，再開啟作品網址](./images/cloudflare-drop-flow.svg)

1. 在建立畫面找到上傳靜態檔案的選項（`Upload your static files`）。這次直接從電腦上傳，略過連接 GitHub 和範本選項。
2. 把整個 `public` 資料夾拖進上傳區。若畫面列出檔案，確認第一層就有 `index.html`，並包含 `style.css`、`script.js` 和 `images` 裡的插畫。
3. 確認網站名稱。可用系統提供的名稱，或在可編輯時改成容易辨識的名稱，例如 `campus-market`。按「部署」（`Deploy`），等畫面顯示完成。

## 找到能分享的網址

回到「Workers 和 Pages」，在作品名稱下方找結尾為 `workers.dev` 的網址。點進作品，按「造訪」（`Visit`）或開啟作品網址。看到橘貓海報後，從瀏覽器網址列複製完整連結。

| 網址範例 | 用途 |
| --- | --- |
| `https://campus-market.studio.workers.dev` | 示範作品網址。分享時請複製自己網站的實際網址。 |
| `https://dash.cloudflare.com/…` | 管理帳戶與修改作品，請自己保留。 |

用無痕視窗貼上作品網址，試按「查看地點」。看到「操場入口」後，再進入下一章做手機驗收。

延伸閱讀　[Cloudflare 靜態網站資源](https://developers.cloudflare.com/workers/static-assets/) · [平台提供的網站網址](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)

[⬅️ 上一章　確認檔案](./01_確認上傳資料夾.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　確認上線 ➔](./03_手機驗收.md)
