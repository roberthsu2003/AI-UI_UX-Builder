# Google Stitch × Antigravity App 整合實戰

> 學完〈[建立自己的 DESIGN.md](../建立自己的DESIGN_md)〉之後，你已經能產出多種不同風格的原型。這個單元把 **Google Stitch** 與 **Antigravity App** 串起來，帶你走完「畫布生成 → **即時預覽與匯出** → Stitch MCP ＋ 官方 Skills 轉網頁 → **Antigravity 內建 Chrome 視覺化精修局部設計**」的實戰流程。

---

## 💡 為什麼這樣搭配？

- **Google Stitch 負責發散與預覽**：用說的、截圖或 `DESIGN.md` 快速產出高質感單頁設計與多種變體，直接用 `New Tab` 或 `Show QR Code` 在電腦與手機實機預覽，不必一次硬做多頁。
- **Stitch MCP ＋ 官方 Stitch Skills 負責交棒**：在 Antigravity App 裡直接呼叫 Stitch、套用風格規範檔，並用官方技能把畫面轉成結構乾淨的本機網頁專案。
- **Antigravity 內建 Chrome 負責視覺化局部精修**：解決「畫布 Beta 圈選不一定穩定、純文字又很難描述局部改哪裡」的痛點——直接在真實渲染畫面上點選元件、做視覺標註並檢查 RWD，改完再回寫 `DESIGN.md`。

---

## 🗺️ 學習地圖（共 7 章）

本單元以**「山城小旅行」**為主線實戰（你也可以直接帶入前一單元建立的風格規範檔）。

### 階段一｜Stitch 畫布生成與調整

| 章節 | 核心主題 | 重點技能 |
| :--- | :--- | :--- |
| [01. 認識 Google Stitch](01_認識Google_Stitch) | 工具定位與三方分工 | 認識 Stitch 畫布、與 Antigravity App／pen.dev 怎麼分工，完成第一個畫面 |
| [02. 輸入與 Prompt](02_輸入與Prompt_從一句話到整頁) | 從一句話到完整頁面 | 好 Prompt 的五個部分，以及截圖、草圖與語音等輸入方式 |
| [03. 修改畫面：對話、圈選與變體](03_修改畫面_對話圈選與變體) | 大方向調整與多版本比較 | 用右側懸浮選單 `Variations`（`⇧V`）、`Regenerate`（`⇧R`）比較變體；了解 Beta 圈選／留言工具的定位 |
| [04. 主題、設計系統與 DESIGN.md](04_主題設計系統與DESIGN_md) | 統一視覺規範 | 匯入前一單元選定的風格規範檔，讓所有畫面遵守同一套規則 |

### 階段二｜預覽、匯出與交棒

| 章節 | 核心主題 | 重點技能 |
| :--- | :--- | :--- |
| [05. 預覽、匯出與交棒](05_預覽匯出與交棒) | 免做多頁，直接預覽與匯出 | 用 `New Tab`（`⇧P`）與 `Show QR Code` 實機預覽；掌握 `Export` 四種出口（AI Studio、Figma、`.zip`、Code）與合併 RWD 網頁（附即用素材包） |

### 階段三｜Stitch × Antigravity App 深度整合（★ 核心重點）

| 章節 | 核心主題 | 重點技能 |
| :--- | :--- | :--- |
| [06. 在 Antigravity App 串接 Stitch MCP 與官方 Stitch Skills](06_用MCP讓AI控制Stitch) | 自動化生成與轉碼 | ★ 設定全域／專案 Stitch MCP、安裝 `google-labs-code/stitch-skills`，把風格規範一氣呵成轉成本機網頁專案 |
| [07. 用 Antigravity 內建 Chrome 視覺化精修局部設計](07_Antigravity內建Chrome視覺化局部精修) | 視覺化局部精修 | ★ 在內建 Chrome 點選元件、視覺標註與切換 RWD 寬度精修細節，定案後回寫 `DESIGN.md` |

### 練習與驗收

- [範例 Prompt 庫](./範例Prompt庫.md)：八種常見網站類型的現成 Prompt，可直接套用練習。
- [期末專題：做出自己的 RWD 網站](./期末專題_做出自己的RWD網站.md)：換成自己的題目獨立走完「原型預覽 → Antigravity 視覺化局部精修 → 上線」流程。

---

## 🛠️ 開始前的準備

- [ ] **Google 帳號**：用來登入 Google Stitch。
- [ ] **Antigravity App**：含內建 Chrome 瀏覽器預覽與 `/browser` 工具，用來串接 MCP 與視覺化精修局部設計。
- [ ] **Node.js**：第 06 章用 `npx` 安裝官方 `stitch-skills` 或執行 `stitch-mcp` 時會用到。
- [ ] **手機一支**：第 05 章用 `Show QR Code` 掃碼直接測試手機畫面。

> [!TIP]
> **關於 Stitch 每日額度**：Stitch 目前免費提供每日生成額度（台灣時間早上 8 點重置）。畫布大方向定案後，第 07 章轉到本地用 Antigravity 內建 Chrome 視覺化精修，**完全不消耗 Stitch 額度**。

---

## 🎬 參考影片

以下兩支影片示範了 Google Stitch 搭配 Antigravity、MCP 與技能工作流的實戰脈絡，建議搭配階段三一起觀看：

- [Google Stitch × Antigravity 工作流實戰示範（影片 1）](https://www.youtube.com/watch?v=yqdxBDhcNZk)
- [Stitch MCP 與 Antigravity 整合設計開發流程（影片 2）](https://www.youtube.com/watch?v=YJNs1FGckpc)

---

## ❓ 常見問題與疑難排解

<details>
<summary>產生出來的畫面都長得差不多，很像公版？</summary>

Prompt 太短，Stitch 只能用最常見的樣子補齊。回到第 02 章確認五個部分都有寫，或在第 04、06 章直接餵入你在前一單元產出的風格 `.md` / `DESIGN.md`。

</details>

<details>
<summary>改了一個地方，其他地方也跟著變了？</summary>

在 Stitch 畫布裡若該版本支援，可先試用圈選（Annotate）或 Edit（屬 Beta 功能，不一定穩定）；最穩定的做法是匯出或透過 MCP 轉成程式碼後，進第 07 章用 Antigravity 內建 Chrome 點選元件或視覺標註鎖定局部修改範圍，並在指令加上「其他部分維持不變」。

</details>

<details>
<summary>需要做很多頁才能預覽或測試嗎？</summary>

不需要。用單頁設計搭配第 05 章的 `New Tab`（`⇧P`）、`Show QR Code` 手機掃碼，或匯出到 `AI Studio (PREVIEW)` 就能立即檢視與互動測試。

</details>

<details>
<summary>出現額度用完、無法產生的訊息？</summary>

等每日額度重置（台灣時間早上 8 點）。等待時可以先用 Antigravity 內建 Chrome 針對已經匯出到本地的畫面做視覺化局部微調，不需消耗 Stitch 額度。

</details>
