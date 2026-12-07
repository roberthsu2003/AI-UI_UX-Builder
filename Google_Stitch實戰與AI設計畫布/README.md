# Google Stitch × Antigravity App 整合實戰：從 DESIGN.md 原型到視覺化局部精修

> 學完〈[建立自己的 DESIGN.md](../建立自己的DESIGN_md)〉之後，你已經能產出多個不同風格的原型給團隊挑選。但接下來一定會遇到一個痛點：**整體方向選好了，某個按鈕、卡片或區塊細節想微調，只靠純文字對話卻很難改到精準到位。**

這個單元把 **Google Stitch** 與 **Antigravity App** 串起來，帶你走完「畫布發散 → 設計系統 → 轉成程式碼 → **視覺化局部精修**」的完整實戰流程：

- **Google Stitch 負責發散與雛形**：用說的、截圖或 `DESIGN.md` 快速產出多頁介面與變體，也能先在畫布上做區塊圈選（Annotate）。
- **Stitch MCP ＋ 官方 Stitch Skills 負責無縫交棒**：在 Antigravity App 裡不開瀏覽器就能呼叫 Stitch、套用風格規範檔，並用官方技能直接轉成乾淨的網頁程式碼。
- **Antigravity 內建 Chrome 負責視覺化局部精修**：直接在真實渲染的網頁畫面上點選元件、視覺標註與切換 RWD 寬度，指哪改哪，改完再回寫 `DESIGN.md`。

---

## 這套教材怎麼學？

你的工作不是手動刻每一行 CSS，而是**「做對判斷、指對位置」**：

1. **說清楚**：寫出五要素俱全的 Prompt，或直接帶入前一單元建立的風格 `.md` / `DESIGN.md`。
2. **選得準**：用變體（Variants）比較好幾個版本，挑出最適合使用者的一個。
3. **接得順**：在 Antigravity App 串接 Stitch MCP 與官方 `stitch-skills`，把定稿轉換成真實網頁專案。
4. **改得精**：用 Antigravity 內建 Chrome 邊看畫面邊點選元件、視覺標註精修局部設計，只改動想調的區塊，其他部分紋絲不動。

### 自學的人請這樣讀

1. **觀念**：先讀懂這一章要解決什麼問題（約 10 分鐘）。
2. **範例**：照著打開 Stitch 或 Antigravity App 操作，📋 標示的 Prompt 點開就能複製。
3. **換你做**：每個範例後面的「換你觀察／判斷／檢查」是重點，請親手比對結果。
4. **自我檢核**：每一項都能打勾，再進下一章。

> [!TIP]
> 建議準備一份筆記，記下每一章「換你判斷」的答案與修改前後截圖。走完八章，這份筆記就是期末專題報告的草稿。

---

## 學習地圖

全部章節都用同一個專案練習：**「山城小旅行」**，一個預約新竹、苗栗山城一日遊的 RWD 網站（你也可以帶入自己在前一單元做好的風格規範檔）。

### 階段一：Stitch 畫布基礎、局部修改與 DESIGN.md

- [01. 認識 Google Stitch](01_認識Google_Stitch)：Stitch 是什麼、和 Antigravity App／pen.dev 怎麼分工，並產生第一個畫面。（約 40 分鐘）
- [02. 輸入與 Prompt](02_輸入與Prompt_從一句話到整頁)：好 Prompt 的五個部分，以及截圖、草圖、語音等輸入方式。（約 1.5 小時）
- [03. 修改畫面：對話、圈選與變體](03_修改畫面_對話圈選與變體)：在 Stitch 畫布上用 Annotate 圈選、Edit 單一元件與變體比較，先在設計稿階段把大方向調準。（約 1.5 小時）
- [04. 主題、設計系統與 DESIGN.md](04_主題設計系統與DESIGN_md)：將前一單元選定的風格規範匯入 Stitch，讓所有頁面遵守同一套規則。（約 1.5 小時）

### 階段二：多頁原型、匯出與 RWD

- [05. 多頁網站與互動原型](05_多頁網站與互動原型)：做出五頁網站，按 Play 試玩，找同學試用。（約 2.5 小時）
- [06. 匯出、發布與交棒](06_匯出發布與交棒)：分享原型連結、Netlify 發布，以及把桌機與手機版合併成 RWD 網頁。（約 2 小時）

### 階段三：Stitch × Antigravity App 整合與視覺化局部精修

- [07. 在 Antigravity App 串接 Stitch MCP 與官方 Stitch Skills](07_用MCP讓AI控制Stitch)：★ 連接 Stitch MCP、安裝 `google-labs-code/stitch-skills`，讓 Antigravity 直接讀取風格規範、呼叫 Stitch 生成畫面並轉成本機網頁專案。（約 2 小時）
- [08. 用 Antigravity 內建 Chrome 視覺化精修局部設計](08_Antigravity內建Chrome視覺化局部精修)：★ 解決「只靠對話改不準局部」的痛點！用內建 Chrome 點選元件、視覺標註與 RWD 斷點檢查來精修細節，最後把新規則回寫 `DESIGN.md`。（約 1.5 小時）

### 練習與驗收

- [範例 Prompt 庫](./範例Prompt庫.md)：咖啡廳、作品集、報名頁、電商、診所 App、後台儀表板、募款頁、舊站改版，八種題目的現成 Prompt。
- [期末專題：做出自己的 RWD 網站](./期末專題_做出自己的RWD網站.md)：換一個自己的題目獨立走完「原型 → Antigravity 視覺化局部精修 → 上線」流程，附評分規準。

> 時間是第一次學的參考值，不含等待 AI 產生的時間。

---

## 開始前的準備

- [ ] 一個 Google 帳號（登入 Stitch）。
- [ ] **Antigravity App**（含內建 Chrome 瀏覽器預覽與 `/browser` 工具，用來串接 MCP 與做視覺化局部精修）。
- [ ] **Node.js**（第 07 章用 `npx` 安裝官方 `stitch-skills` 或執行 Stitch MCP 時會用到）。
- [ ] 一支手機，用來測試手機版原型。

> [!TIP]
> Stitch 與 Antigravity App 更新很快，按鈕名稱和位置可能和講義略有不同。講義會說明「功能是什麼」，請以你畫面上的實際名稱為準。

### 關於 Stitch 使用額度

Stitch 目前**免費**使用，但每個 Google 帳號每天有產生次數的額度，**每天台灣時間早上 8 點**（UTC 午夜）重置。省額度的習慣：

- Prompt 先寫完整再送出，比送出後一直補充更省。
- 畫面大方向定案後，第 08 章轉到本地用 Antigravity 內建 Chrome 視覺化精修，**完全不會消耗 Stitch 生成額度**。
- 變體數量先用 3 個，不要每次都開到 5 個。

---

## 參考影片

以下兩支影片示範了 Google Stitch 搭配 Antigravity、MCP 與技能工作流的實戰脈絡，建議搭配階段三一起觀看：

- [Google Stitch × Antigravity 工作流實戰示範（影片 1）](https://www.youtube.com/watch?v=yqdxBDhcNZk)
- [Stitch MCP 與 Antigravity 整合設計開發流程（影片 2）](https://www.youtube.com/watch?v=YJNs1FGckpc)

---

## 常見問題與疑難排解

<details>
<summary>產生出來的畫面都長得差不多，很像公版？</summary>

Prompt 太短，Stitch 只能用最常見的樣子補齊。回到第 02 章確認五個部分都有寫，或在第 04、07 章直接餵入你在前一單元產出的風格 `.md` / `DESIGN.md`。

</details>

<details>
<summary>改了一個地方，其他地方也跟著變了？</summary>

在 Stitch 畫布裡改用圈選（Annotate）或 Edit 選取單一元件；若已經轉成程式碼，請看第 08 章用 Antigravity 內建 Chrome 點選元件或視覺標註來鎖定局部修改範圍，並在指令加上「其他部分維持不變」。

</details>

<details>
<summary>每一頁的導覽列、顏色都不一樣？</summary>

產生新頁面前要先讓專案套用 `DESIGN.md`。在 Antigravity 內建 Chrome 局部精修完定案後，也要記得把新決策回寫進 `DESIGN.md`（見第 04、08 章）。

</details>

<details>
<summary>出現額度用完、無法產生的訊息？</summary>

等每日額度重置（台灣時間早上 8 點）。等待時可以先用 Antigravity 內建 Chrome 針對已經匯出到本地的畫面做視覺化局部微調，不需消耗 Stitch 額度。

</details>

<details>
<summary>網址打開後跳到 stitch.google.com？</summary>

正常。Stitch 的網址 `stitch.withgoogle.com` 會自動轉到新網域，兩個都是官方網站。

</details>
