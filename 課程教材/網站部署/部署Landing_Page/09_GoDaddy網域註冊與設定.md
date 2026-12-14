# 讓作品有自己的網址｜GoDaddy 網域註冊與 Cloudflare 設定

[總覽](./README.md) ｜ [功能與用量](./08_Workers功能與用量.md) ｜ **自己的網域** ｜ [綁定作品](#connect-site)

校園市集的海報要送印了，你想把哪個網址放在海報上？這一章會把已發布的市集網站連到自己的網域名稱（Domain Name），保留原本的網頁、插畫和互動功能。

> **全班都會學，是否付費註冊由你決定。** 沒有購買網域的同學可以用現有的 `workers.dev` 網址交作品。跟著圖解辨認欄位即可，不必結帳或更動任何設定。

![從平台網址到品牌網址，兩個網址都能開啟同一份校園市集作品](./images/domain.svg)

以 `https://www.example.com` 為例，看看同一個網域在三個操作位置各有什麼用途。

| 在哪裡操作 | 要填什麼 | 目的 |
| --- | --- | --- |
| GoDaddy 購買網域 | `example.com` | 註冊自己的根網域（Apex Domain），日後在 GoDaddy 續約。 |
| Cloudflare 管理網域 | `example.com` | 加入已購買的網域，完成名稱伺服器（Nameservers）設定後，在 Cloudflare 管理網域名稱系統（DNS）記錄。 |
| Cloudflare Workers 的作品內 | `www.example.com` | 設定子網域（Subdomain）`www`，讓訪客開啟這份作品。無須另外購買 `www`。 |

下文的 `example.com` 是示範用的網域。實作時請換成自己的名稱。

## 步驟 1　在 GoDaddy 購買網域，立即關閉自動續約

> [!IMPORTANT]
> **購買後一定要關閉自動續約（Auto-renew），並確認設定已生效。** 記下到期日，想繼續使用就要在到期前手動續約。只跟著練習的同學可以搜尋名稱，不必結帳。

1. 到 [GoDaddy 網域搜尋](https://www.godaddy.com/zh/網域)，輸入想要的名稱，例如品牌英文名加上 `.com`。省略 `https://` 和 `www`。
2. 決定購買前，核對拼字、註冊年限、幣別、首期總額和續約價格。網站已放在 Cloudflare，可略過主機和建站方案。結帳後依通知驗證聯絡資訊。
3. 登入 GoDaddy，開啟「續約與帳單」→「管理訂閱」，核對剛買的網域名稱，關閉自動續約。
4. 回到訂閱清單，確認這個網域已停止自動續約，並記錄到期日。若網域尚未啟用，請在啟用後回來完成檢查。

<details>
<summary>畫面只有「取消方案」怎麼辦？</summary>

依 [GoDaddy 官方說明](https://www.godaddy.com/zh/help/cancel-a-subscription-for-my-godaddy-product-20008)，選取該網域的「取消方案」，依提示選擇原因並按「繼續取消」。先核對畫面顯示可使用至本期結束，再按「確認取消」。若畫面提示立即刪除網域，請停止操作。

</details>

## 步驟 2　在 Cloudflare 新增同一個網域，複製名稱伺服器

1. 登入 [Cloudflare 控制台](https://dash.cloudflare.com/)，使用發布作品的帳戶。展開左側「網域」→「概覽」，按右上角 **「＋ 新增網域」**。若清單已有自己的網域，直接點名稱。
2. 輸入在 GoDaddy 購買的同一個根網域，例如 `example.com`。選擇掃描現有記錄，核對後依畫面選用免費方案（`Free`）。這裡不需要再買一次，也不用選「註冊」或「轉移」。
3. 回到網域清單，**點選網域名稱**，進入 `DNS` →「設定」，找到 Cloudflare 指派給這個網域的兩組名稱伺服器位址。逐一複製完整位址，保留分頁方便核對。

![Cloudflare 左側網域概覽，先新增網域，再點清單內的網域名稱，進入 DNS 設定取得兩組位址](./images/cloudflare-domain-setup.svg)

## 步驟 3　回 GoDaddy 變更名稱伺服器

> 以下以新註冊、尚未使用的網域為例。若已有網站或信箱，更換名稱伺服器可能使服務中斷。請先讓管理者核對所有記錄及網域名稱系統安全擴充（DNSSEC）設定，再依 [官方切換指引](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/) 操作。

1. 在 [GoDaddy 網域組合](https://dcc.godaddy.com/) 點選剛買的網域，按上方 `DNS`，再選下方的「名稱伺服器」分頁。
2. 按右側「變更名稱伺服器」，選擇使用自訂名稱伺服器。
3. 將原有位址換成從 Cloudflare 複製的兩組位址，每格一組。儲存並確認變更，再與 Cloudflare 畫面逐一比對。

![GoDaddy 的 DNS 分頁，選名稱伺服器後按右側變更名稱伺服器，儲存後核對兩組位址](./images/nameservers.svg)

## 步驟 4　等待 15 分鐘，回 Cloudflare 確認狀態

回到 Cloudflare 左側「網域」→「概覽」，重新整理網頁。在自己的網域那一列查看「狀態」。

- **使用中（Active）**　Cloudflare 已開始管理網域記錄，可以接著綁定作品。日後仍在 GoDaddy 續約。
- **仍在等待驗證**　15 分鐘是第一次檢查的時間，實際生效可能更久。核對 GoDaddy 儲存的兩組位址與 Cloudflare 指派的位址是否完全相同。若相同，稍後再查。

<a id="connect-site"></a>

## 網域啟用後，將網址連到作品

這次要找的是 **作品上方的「網域」分頁**。前面讓 Cloudflare 管理整個網域，現在要把 `www` 這個網址連到校園市集。

![在作品的網域分頁找到自訂網域與路由，按新增網域，完成後在名稱欄核對 www.example.com](./images/worker-custom-domain.svg)

1. 點「運算」→「Workers 和 Pages」，選擇已發布的校園市集，再按上方「網域」。
2. 在「自訂網域與路由」按藍色的「新增網域」。旁邊的「新增路由」這次用不到。
3. 輸入 `www.example.com`，省略 `https://` 和斜線，確認新增自訂網域（`Add Custom Domain`）。若名稱已被使用，先查清楚原有記錄的用途，避免直接刪除。
4. 等 Cloudflare 建立記錄及憑證。在下方「名稱」欄確認完整網址，然後用手機打開 `https://www.example.com`，確認看得到橘貓海報，且沒有憑證警告。

官方圖解　[Cloudflare 加入網域](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/) · [GoDaddy 變更名稱伺服器](https://www.godaddy.com/zh/help/change-my-domain-nameservers-664) · [Cloudflare Workers 自訂網域](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

[⬅️ 上一章　功能與用量](./08_Workers功能與用量.md) ｜ [🏠 回總覽](./README.md) ｜ [回課程首頁 ➔](../../../README.md)
