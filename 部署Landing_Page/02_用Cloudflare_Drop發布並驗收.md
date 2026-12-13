# 02　用 Cloudflare Drop 發布網站

[總覽](./README.md) ｜ [01 確認檔案](./01_確認上傳資料夾.md) ｜ **02 拖曳發布** ｜ [03 確認上線](./03_手機驗收.md)

**Cloudflare Drop 是上傳入口，Cloudflare Workers 是網站上線後的管理服務。** 先透過 Drop 發布靜態檔案，認領後會在帳號中看到一個網站專案（Worker）。下次改稿請回到同一個專案。

在 Cloudflare Drop 可以先看網站上線的樣子，再登入保存作品。上傳前請準備好可收信的電子郵件地址，並確認資料夾內的內容都可以公開。

![先上傳看臨時預覽，再登入認領，最後確認公開網址](./images/cloudflare-drop-flow.svg)

## 1. 上傳並看預覽

1. 在電腦開啟 [Cloudflare Drop](https://www.cloudflare.com/drop/)，找到拖曳上傳區。
2. 將包含 `index.html` 的整個資料夾拖入。也可選用壓縮檔（`.zip`），但打開壓縮檔後應直接看見首頁，外面不要再包一層資料夾。
3. 上傳完成後，保留結果頁，另開分頁查看臨時預覽。以校園市集為例，核對活動日期、海報與地圖連結。
4. 若圖片消失，確認圖片資料夾有一起上傳，並檢查檔名大小寫，例如 `Poster.jpg` 和 `poster.jpg` 必須統一。修正後再上傳。

## 2. 辨認結果頁上的三種操作

| 畫面上的項目 | 點下去會發生什麼？ |
| --- | --- |
| 臨時預覽網址 | 可以先看網頁。即使打得開，也還沒有把作品存入帳號。 |
| 認領（`Claim`） | 進入登入或註冊流程，把網站加入自己的 Cloudflare 帳號。 |
| 複製認領連結（`Copy claim link`） | 取得能認領網站的連結。請自己保管，避免貼到群組或作品集。 |

> **注意結果頁的倒數**　要在倒數結束前完成整個認領流程。只按下 `Claim` 或停在登入畫面，仍可能逾期。逾期後需要重新上傳。

## 3. 認領後找到訪客網址

1. 回到上傳結果頁，按 `Claim`。已有帳號請登入，第一次使用則建立帳號，依提示完成電子郵件驗證。
2. 確認作品要存入的帳號，完成後續提示。進入 [Cloudflare 控制台](https://dash.cloudflare.com/)，在網站服務清單（`Workers & Pages`）找到這次建立的網站（`Worker`）。
3. 點進專案，按上方「網域」，在網站網址（`Worker URL`）區塊找到綠色「生產」那一列。確認開關已開啟，並看到「任何人皆可造訪此 URL」。
4. 按右上角「造訪」，核對首頁後複製瀏覽器網址列中的完整網址。沒有自訂網域時，通常是 `https://專案名稱.帳號子網域.workers.dev`。請使用你畫面上的實際值。
5. 用無痕視窗開啟剛複製的連結。如果網址含有 `dash.cloudflare.com`，請回到上一步重新取得訪客網址。

![在 Workers 網域分頁尋找生產網址，並辨認預覽開關和新增網域按鈕](./images/worker-domains.svg)

## 4. 下次改稿要去哪裡？

將專案管理頁加入書籤。下次修改內容時，到原專案右上角按「新部署」。如果再次從 Drop 首頁上傳，可能會建立另一個專案。詳見 [更新與回復版本](./03B_更新與回復版本.md)。

[Cloudflare 官方上傳畫面](https://developers.cloudflare.com/changelog/post/2026-07-08-cloudflare-drag-and-drop/) · [認領與逾期說明](https://developers.cloudflare.com/workers/platform/claim-deployments/#claim-the-account)

[⬅️ 上一章　確認檔案](./01_確認上傳資料夾.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章　確認上線 ➔](./03_手機驗收.md)
