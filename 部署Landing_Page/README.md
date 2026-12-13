# 用 Cloudflare Workers 發布與管理網站

同一個校園市集網站，第一次把資料夾拖進 **Cloudflare Drop**，認領後在 **Cloudflare Workers** 管理。之後用 **GitHub Desktop** 保存改稿，推送後讓 Cloudflare 自動檢查並更新原網站。

[第一次上傳 ➔](https://www.cloudflare.com/drop/) ｜ [已經發布，開啟控制台 ➔](https://dash.cloudflare.com/) ｜ [下載自動部署練習包](./workers-starter.zip)

![首次上傳建立網站，之後透過 GitHub Desktop 和 Workers Builds 更新同一個網站](./images/deploy-overview.svg)

## 第一次上線

| 章節 | 完成後能做什麼 |
| --- | --- |
| [00　前端與後端](./00_認識前端與後端.md) | 判斷報名表是否需要另外接收資料的服務 |
| [01　確認上傳資料夾](./01_確認上傳資料夾.md) | 找到包含首頁和圖片的那一層 |
| [02　拖曳上傳與認領](./02_用Cloudflare_Drop發布並驗收.md) | 在自己的帳號中找到網站 |
| [03　確認網站已公開](./03_手機驗收.md) | 用手機開啟訪客網址 |

## 上線後管理與改稿

| 章節 | 適合情境 |
| --- | --- |
| [03A　Workers 控制台](./03A_Workers控制台.md) | 看懂八個分頁、公開網址和訪客權限 |
| [03B　更新與回復版本](./03B_更新與回復版本.md) | 手動換稿或緊急復原 |
| [04　選修・GoDaddy 品牌網址](./04_GoDaddy網域註冊與設定.md) | 想把自訂網址印上海報。不購買也能完成後續章節 |
| [05　GitHub Desktop 版本管理](./05_GitHub_Desktop版本管理.md) | 用圖形介面保存一版設計、推送給團隊 |
| [06　自動檢查與部署](./06_Workers自動部署.md) | 設定持續整合與持續部署（CI/CD），先預覽再發布 |
| [07　Workers 功能與用量](./07_Workers功能與用量.md) | 查詢檔案限制、進階功能與需要工程師協助的部分 |

[⬅️ 回課程首頁](../README.md) ｜ [從前端與後端開始 ➔](./00_認識前端與後端.md)
