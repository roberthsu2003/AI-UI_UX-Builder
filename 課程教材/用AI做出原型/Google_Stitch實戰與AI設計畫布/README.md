# Google Stitch × Antigravity App 整合實戰

> 學完〈[建立自己的 DESIGN.md](../../定義風格/建立自己的DESIGN_md/README.md)〉之後，你已經能產出多種不同風格的原型。這個單元把 **Google Stitch** 與 **Antigravity App** 串起來，帶你走完「畫布生成 → **即時預覽與匯出** → Stitch MCP ＋ 官方 Skills 轉網頁 → **Antigravity 內建 Chrome 視覺化精修局部設計**」的實戰流程。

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
| [01. 認識 Google Stitch](./01_認識Google_Stitch/README.md) | 工具定位與三方分工 | 認識 Stitch 畫布、與 Antigravity App／pen.dev 怎麼分工，完成第一個畫面 |
| [02. 輸入與 Prompt](./02_輸入與Prompt_從一句話到整頁/README.md) | 從一句話到完整頁面 | 好 Prompt 的五個部分，以及截圖、草圖與語音等輸入方式 |
| [03. 修改畫面：對話、圈選與變體](./03_修改畫面_對話圈選與變體/README.md) | 大方向調整與多版本比較 | 用右側懸浮選單 `Variations`（`⇧V`）、`Regenerate`（`⇧R`）比較變體；了解 Beta 圈選／留言工具的定位 |
| [04. 主題、設計系統與 DESIGN.md](./04_主題設計系統與DESIGN_md/README.md) | 統一視覺規範 | 匯入前一單元選定的風格規範檔，讓所有畫面遵守同一套規則 |

### 階段二｜預覽、匯出與交棒

| 章節 | 核心主題 | 重點技能 |
| :--- | :--- | :--- |
| [05. 預覽、匯出與交棒](./05_預覽匯出與交棒/README.md) | 免做多頁，直接預覽與匯出 | 用 `New Tab`（`⇧P`）與 `Show QR Code` 實機預覽；掌握 `Export` 四種出口（AI Studio、Figma、`.zip`、Code）與合併 RWD 網頁（附即用素材包） |

### 階段三｜Stitch × Antigravity App 深度整合（★ 核心重點）

| 章節 | 核心主題 | 重點技能 |
| :--- | :--- | :--- |
| [06. 在 Antigravity App 串接 Stitch MCP 與官方 Stitch Skills](./06_用MCP讓AI控制Stitch/README.md) | 自動化生成與轉碼 | ★ 用專案層級 Plugin 設定 Stitch MCP 與官方 `stitch-skills`（可隨時手動開關），把風格規範一氣呵成轉成本機網頁專案 |
| [07. 用 Antigravity 內建 Chrome 視覺化精修局部設計](./07_Antigravity內建Chrome視覺化局部精修/README.md) | 視覺化局部精修 | ★ 在內建 Chrome 點選元件、視覺標註與切換 RWD 寬度精修細節，定案後回寫 `DESIGN.md` |
