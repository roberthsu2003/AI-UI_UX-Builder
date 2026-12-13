# 用 Cloudflare Workers 發布與管理網站

用 Cloudflare Workers 部署你的網站，取得可分享的公開網址。如果是靜態網站（Static Site），可以直接把網站資料夾拖到 Cloudflare Drop 上傳。日後更新內容時，可以手動發布，也可以用 GitHub Desktop 推送變更，讓 Cloudflare 自動部署。

- **手上已有網站**　準備好含 `index.html` 的資料夾和能收信的帳號，[直接開始上傳](./02_用Cloudflare_Drop發布並驗收.md)。
- **想跟著範例操作**　[下載網站部署練習包](./workers-starter.zip)，解壓縮後只上傳 `public`，其餘檔案留給自動部署練習。
- **網站已經上線**　[開啟控制台](https://dash.cloudflare.com/)，選擇原本的網站。使用平台網址就能完成課程。

![首次上線用 Cloudflare Drop，日後用 GitHub Desktop 推送到同一個網站](./images/deploy-overview.svg)

## 第一次發布網站

- [認識前端與後端](./00_認識前端與後端.md)　判斷哪些功能需要後端服務
- [確認上傳資料夾](./01_確認上傳資料夾.md)　找出包含首頁和圖片的資料夾
- [用 Cloudflare Drop 發布](./02_用Cloudflare_Drop發布並驗收.md)　拖曳上傳，預覽並認領網站
- [確認公開網址](./03_手機驗收.md)　用手機和無痕視窗開啟網站

## 管理網址與更新作品

- [Cloudflare Workers 控制台](./04_Workers控制台.md)　管理正式網址、預覽網址與訪客權限
- [更新作品或回復舊版](./05_更新與回復版本.md)　沿用原網址換稿，出錯時恢復先前版本

## 用 GitHub Desktop 管理改稿

- [用 GitHub Desktop 保存改稿](./06_GitHub_Desktop版本管理.md)　用圖形介面提交版本並推送到 GitHub
- [第一次連接 GitHub 與 Cloudflare](./07_Workers自動部署.md)　設定持續整合與持續部署（CI/CD）
- [日常改稿與發布](./07A_日常改稿與發布.md)　更新正式網站，排除發布失敗的原因
- [客戶看稿與合併](./07B_客戶看稿與合併.md)　先分享草稿，確認後再上線

## 功能速查與選修

- [Workers 功能與用量](./08_Workers功能與用量.md)　查詢免費額度、檔案限制與進階功能
- [選修・在 GoDaddy 註冊網域](./09_GoDaddy網域註冊與設定.md)　讓作品使用自己的品牌網址

[⬅️ 回課程首頁](../../../README.md) ｜ [從前端與後端開始 ➔](./00_認識前端與後端.md)
