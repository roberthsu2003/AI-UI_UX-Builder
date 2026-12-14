# 讓作品有自己的網址｜GoDaddy 網域註冊與 Cloudflare 設定

[總覽](./README.md) ｜ [功能與用量](./08_Workers功能與用量.md) ｜ **自己的網域** ｜ [綁定作品](#connect-site)

校園市集的海報要送印了，你想把哪個網址放在海報上？這一章會把已發布的市集網站連到自己的網域名稱（Domain Name），保留原本的網頁、插畫和互動功能。

> **全班都會學，是否付費註冊由你決定。** 沒有購買網域的同學可以用現有的 `workers.dev` 網址交作品。跟著圖解辨認欄位即可，不必結帳或更動任何設定。

![從平台網址到品牌網址，兩個網址都能開啟同一份校園市集作品](./images/domain.svg)

以 `https://www.example.com` 為例，把網址拆成兩部分來看。

| 在哪裡操作 | 要填什麼 | 目的 |
| --- | --- | --- |
| GoDaddy 註冊、Cloudflare 帳戶加入網域 | `example.com` | 取得並管理自己的根網域（Apex Domain）。 |
| Cloudflare Workers 的作品內 | `www.example.com` | 設定子網域（Subdomain）`www`，讓訪客開啟這份作品。無須另外購買 `www`。 |

下文的 `example.com` 是示範用的網域。實作時請換成自己的名稱。

## 步驟 1　先準備 Cloudflare 帳號

開啟 [Cloudflare 控制台](https://dash.cloudflare.com/)，第一次使用請建立帳號並驗證電子郵件。已完成第 02 章的同學直接登入原帳號，到「運算」→「Workers 和 Pages」確認看得到自己的作品。

先保留這個分頁。Cloudflare 會依加入的網域指派 **名稱伺服器（Nameservers）**，只註冊帳號還拿不到這兩組位址。

## 步驟 2　到 GoDaddy 挑選自己的網域

1. 到 [GoDaddy 網域搜尋](https://www.godaddy.com/zh/網域)，輸入想印在作品集上的名稱和結尾，例如品牌英文名加上 `.com`。不用輸入 `https://` 或 `www`。
2. 檢查拼字、是否可註冊、首期總額和續約價格。試著把名稱念給同學聽，看看對方能否一次拼對。

**只跟著練習的同學到這裡就可以停止購買操作。** 記下想用的名稱，接著看老師示範。

決定購買的同學，請確認註冊年限、幣別、自動續約和加購項目。網站已放在 Cloudflare，這次可以略過主機和建站方案。結帳後依通知驗證聯絡資訊，再到 [GoDaddy 網域組合](https://dcc.godaddy.com/) 確認名下有這個網域。已有可用網域的同學可以直接進入下一步。

## 步驟 3　回 Cloudflare 加入網域，複製兩組位址

1. 回到 Cloudflare **帳戶左側的「網域」**（`Domains`），選「加入網域」（`Onboard a domain`）。輸入剛註冊的 `example.com`。
2. 選擇掃描現有的網域名稱系統（DNS）記錄，選用免費方案（`Free`），核對記錄後繼續。
3. 找到 Cloudflare 指派給這個網域的兩組名稱伺服器位址，逐一複製並保留分頁。若已離開畫面，可在該網域的「概觀」（`Overview`）查找。

![從 Cloudflare 複製該網域的兩組名稱伺服器位址，分別貼到 GoDaddy 的兩個欄位](./images/nameservers.svg)

## 步驟 4　在 GoDaddy 貼上位址，讓 Cloudflare 管理記錄

> 以下以新註冊、尚未使用的網域為例。若已有網站或信箱，更換名稱伺服器可能使服務中斷。請先讓管理者核對所有記錄及網域名稱系統安全擴充（DNSSEC）設定，再依 [官方切換指引](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/) 操作。

1. 在 [GoDaddy 網域組合](https://dcc.godaddy.com/) 點自己的網域，選 `DNS` →「名稱伺服器」（`Nameservers`）→「變更名稱伺服器」。
2. 選「使用自己的名稱伺服器」，將原有位址換成上一步複製的兩組位址，每格一組。核對後儲存並確認變更。
3. 回到 Cloudflare 查看網域狀態。若仍在等待驗證，先核對兩組位址是否完整。等狀態顯示「已啟用」（`Active`），再進行下一步。

**網域仍在 GoDaddy 續約。** 這次變更讓 Cloudflare 管理網域記錄，接下來才要指定訪客會看到哪一件作品。

<a id="connect-site"></a>

## 步驟 5　在作品中新增網域

這次要找的是 **作品上方的「網域」分頁**。如果已在步驟 3 加入網域，為什麼還要再加一次？前面讓 Cloudflare 管理整個網域，現在要把 `www` 這個網址連到校園市集。

![在作品的網域分頁找到自訂網域與路由，按新增網域，完成後在名稱欄核對 www.example.com](./images/worker-custom-domain.svg)

1. 點「運算」→「Workers 和 Pages」，選擇已發布的校園市集，再按上方「網域」。
2. 在「自訂網域與路由」按藍色的「新增網域」。旁邊的「新增路由」這次用不到。
3. 輸入 `www.example.com`，省略 `https://` 和斜線，確認新增自訂網域（`Add Custom Domain`）。若名稱已被使用，先查清楚原有記錄的用途，避免直接刪除。
4. 等 Cloudflare 建立記錄及憑證。在下方「名稱」欄確認完整網址，然後用手機打開 `https://www.example.com`，確認看得到橘貓海報，且沒有憑證警告。

> **印刷前核對**　只設定 `www.example.com` 時，請在海報上保留 `www`。若也想使用 `example.com`，請另外新增並測試。若使用行動條碼（QR Code），記得掃描印刷稿確認連結。

## 全班練習｜規劃作品集網址

假設你選的網域是 `example.com`，請在紙上寫出到 GoDaddy 註冊的名稱、在作品中新增的名稱，以及印在名片上的完整網址。

<details>
<summary>展開核對答案</summary>

- 在 GoDaddy 註冊 `example.com`。
- 在作品的「新增網域」填入 `www.example.com`。
- 在名片上印出 `https://www.example.com`。

</details>

官方圖解　[Cloudflare 加入網域](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/) · [GoDaddy 變更名稱伺服器](https://www.godaddy.com/zh/help/change-my-domain-nameservers-664) · [Cloudflare Workers 自訂網域](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

[⬅️ 上一章　功能與用量](./08_Workers功能與用量.md) ｜ [🏠 回總覽](./README.md) ｜ [回課程首頁 ➔](../../../README.md)
