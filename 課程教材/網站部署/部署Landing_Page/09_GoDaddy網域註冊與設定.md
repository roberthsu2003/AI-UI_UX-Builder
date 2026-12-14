# 選修｜在 GoDaddy 註冊網域並連接網站

[總覽](./README.md) ｜ [功能與用量](./08_Workers功能與用量.md) ｜ **品牌網址** ｜ [連接 Workers](#連接-cloudflare-workers)

**使用平台提供的網址就能完成前面所有章節。** 想把品牌網址印上海報或名片，再考慮付費註冊網域（Domain Name）。網站檔案仍放在原本的發布平台。

![在 GoDaddy 註冊品牌網域，設定活動網址，讓訪客連到已發布的網站](./images/domain.svg)

以 `https://event.example.com/` 為例，向 GoDaddy 註冊的是根網域（Apex Domain）`example.com`。前面的 `event` 是自己設定的子網域（Subdomain），不用再買一次。下文的 `example.com` 是示範名稱，操作時請換成自己的網域。

## 到 GoDaddy 搜尋與註冊

1. 打開 [GoDaddy 網域搜尋](https://www.godaddy.com/zh/網域)，輸入想要的品牌名稱和結尾，例如「品牌英文名＋`.com`」。搜尋時不用輸入 `https://` 或斜線。
2. 查看能否註冊。若已有人使用，試試加上品牌類別、地區或更換結尾。注意拼字，選容易口述、印在海報上也看得清楚的名稱。
3. 將選定的網域加入購物車。只想連到現有網站，可以略過額外的主機、建站工具和信箱方案。
4. 登入或註冊 GoDaddy 帳號，填寫正確的註冊人聯絡資訊。替客戶製作網站時，先確認網域歸屬、管理帳號與日後負責續約的人。
5. **付款前**核對完整網域、註冊年限、幣別、首期總額、續約價格、自動續約設定和附加服務。只想練習的同學可以停在這裡。
6. 決定購買後才完成結帳。登入 [GoDaddy 網域組合](https://dcc.godaddy.com/)，確認清單內有新網域。若出現驗證通知，依 [聯絡資訊驗證說明](https://www.godaddy.com/zh/help/verifying-contact-information-for-icann-validation-8948) 完成驗證。

## 連接 Cloudflare Workers

網域名稱系統（DNS）負責把訪客輸入的名稱導向網站。這裡以剛註冊、尚未設定信箱的網域為例。如果網域已在同一個 Cloudflare 帳號且狀態為已啟用（`Active`），直接跳到 [綁定活動網址](#綁定活動網址)。

> **請先確認網域用途。** 更換名稱伺服器會影響整個網域。如果已有公司網站或信箱，請先讓原管理者核對全部記錄，尤其是郵件交換記錄（MX）與文字記錄（TXT）。只想練習可繼續使用 `workers.dev` 網址。

![Cloudflare 提供名稱伺服器，回 GoDaddy 填入，啟用後在原網站新增完整網域](./images/nameservers.svg)

### 讓 Cloudflare 管理網域記錄

1. 登入管理網站的 [Cloudflare 帳號](https://dash.cloudflare.com/)，在網域（`Domains`）選加入網域（`Onboard a domain`）。輸入根網域 `example.com`，這一步不加 `event`。
2. 選擇掃描現有記錄，按繼續（`Continue`），確認方案與費用。逐筆核對掃描結果，補齊漏掉的記錄，再複製 Cloudflare 指派的名稱伺服器。
3. 若已啟用網域名稱系統安全擴充（DNSSEC），先依 [Cloudflare 網域加入指引](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/) 在原註冊商停用，完成切換後再依新設定重新啟用。
4. 回 GoDaddy 網域組合，選取網域，進入 `DNS` → 名稱伺服器（`Nameservers`）→ 變更名稱伺服器。選擇自行輸入，將舊值換成 Cloudflare 指派的完整清單，儲存並確認。
5. 回 Cloudflare，等網域狀態顯示已啟用（`Active`）。

### 綁定活動網址

1. 在左側選「運算」→「Workers 和 Pages」→ 選擇已發布的網站。點上方「網域」，找到「自訂網域與路由」，按右側藍色的「新增網域」。這一步請選網站內的分頁，左側的「網域」管理整個帳號。
2. 輸入完整的 `event.example.com`，按新增自訂網域（`Add Custom Domain`）。Cloudflare 會建立所需記錄並申請憑證。若提示名稱已使用，先查明原用途，或改用尚未使用的名稱。

[GoDaddy 更換名稱伺服器圖解](https://www.godaddy.com/zh/help/change-my-domain-nameservers-664) · [Cloudflare 自訂網域設定](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

> 若海報上印的是 `www.example.com`，就要新增 `www.example.com`。只設定這個名稱，並不會自動讓 `example.com` 或 `event.example.com` 指向同一份作品。想讓兩個名稱都可用，可分別新增並測試。

## 確認品牌網址

- [ ] 在無痕視窗開啟自己的完整網址，確認連線使用加密連線（HTTPS），且沒有憑證警告。
- [ ] 手機關閉無線網路，改用行動網路開啟同一網址，確認顯示正確的作品。
- [ ] 用海報上的行動條碼（QR Code）掃一次，確認目的地是品牌網址，再交付印刷。

如果平台提供的網址能開、品牌網址卻打不開，先檢查網域驗證和憑證狀態。記錄更新可能尚未生效。若仍有問題，核對設定位置、`event` 的拼字和綁定的網站，無須重新上傳網站。

[⬅️ 上一章　功能與用量](./08_Workers功能與用量.md) ｜ [🏠 回總覽](./README.md) ｜ [回課程首頁 ➔](../../../README.md)
