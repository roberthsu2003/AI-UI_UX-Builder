# 06. 在 Antigravity App 串接 Stitch MCP 與官方 Stitch Skills

> 這一章把 Google Stitch 直接接進 **Antigravity App**。設定好之後，你只要在同一個工作台裡說一句話，Antigravity 就能讀取你的風格規範、呼叫 Stitch 生成畫面，再把定稿轉成本機可運行的網頁。

![你的 AI 工具透過 Stitch MCP Server 呼叫工具，建立專案、產生與修改畫面](./images/mcp-flow.svg)

---

## 步驟 1：檢查並安裝 Node.js

後續啟動本機網頁預覽與執行工具前，電腦需要先有 **Node.js**（會用到裡面的 `npx` 指令）。打開 **Antigravity App**，直接貼上下方這段話讓 AI 幫你檢查；如果沒有安裝，AI 會幫你裝好：

```text
請幫我檢查這台電腦是否已安裝 Node.js 與 npx（執行 node -v 和 npx -v）。
如果還沒有安裝（或版本過舊），請依照我目前的作業系統（macOS 或 Windows）幫我安裝最新的 Node.js LTS 版本，安裝完成後再檢查一次版本並告訴我結果。
```

---

## 步驟 2：取得 Google Stitch API Key

1. 登入 Google Stitch，打開右上角個人設定（Settings），建立一組 **API Key** 並複製備用。
2. 金鑰就像帳號密碼，**不要貼在公開聊天室，也不要推上 GitHub**。

---

## 步驟 3：請 Antigravity 用「專案層級 Plugin」建立 Stitch MCP（可手動開關）

在 **Antigravity App** 中，如果只單獨放一個 `.agents/mcp_config.json` 並不會被載入；正確且最推薦的做法，是建立成**專案層級 Plugin**（放在本專案的 `.agents/plugins/stitch/`，裡面包含 `plugin.json` 與 `mcp_config.json`）。這樣有四個優點與保護原則：

1. **只在目前專案生效＋可手動開關**：不影響其他專案，且可在側邊欄 **Customizations → Installed** 隨時一鍵開關。
2. **直連官方遠端端點更穩定**：直接連線 Google 官方 `https://stitch.googleapis.com/mcp`，不用額外啟動本地 `npx stitch-mcp` 程序。
3. **不改電腦系統環境變數**：API Key 直接寫在 `.agents/plugins/stitch/mcp_config.json` 內即可，省去設定系統環境變數的麻煩。
4. **不上傳 GitHub（必加 `.gitignore`）**：將 `.agents/plugins/stitch/` 加進 `.gitignore`，推上 GitHub 時就不會外流金鑰。

把下面這段話貼給 **Antigravity App**（記得把 `貼上你的_STITCH_API_KEY` 換成剛剛複製的金鑰）：

```text
請幫我在目前專案建立「專案層級 Plugin」方式的 Google Stitch MCP（不要寫進全域設定，也不要只建單獨的 .agents/mcp_config.json）：
1. 我目前的 Stitch API Key 是：「貼上你的_STITCH_API_KEY」。
2. 在本專案根目錄建立 .agents/plugins/stitch/ 資料夾，包含兩個檔案：
   - plugin.json：設定 name 為 "stitch"、displayName 為 "Google Stitch MCP"，並寫上簡短繁體中文 description。
   - mcp_config.json：使用官方遠端端點（serverUrl 為 "https://stitch.googleapis.com/mcp"，headers 內寫入 "X-Goog-Api-Key": "貼上你的_STITCH_API_KEY"），不要設定系統環境變數。
3. 請務必將 .agents/plugins/stitch/ 加入本專案根目錄的 .gitignore，並確認 git status 不會追蹤這個資料夾，避免金鑰被上傳到 GitHub。
4. 建立完成後，請提醒我在側邊欄 Customizations → Installed 確認啟用，並開一個新對話來測試。
```

### 測試 MCP 是否連線成功

建立完成後，先在側邊欄 **Customizations → Installed** 確認 `Google Stitch MCP` 已啟用，並**開啟一個新對話**讓設定生效，再貼上這段測試指令：

```text
請使用 stitch MCP 工具，幫我列出目前 Google Stitch 帳號裡的所有專案名稱，以及每個專案裡有幾個畫面（只要查詢回報，不要修改任何內容）。
```

- ✅ **連線成功**：Antigravity 會直接列出你在 Stitch 上的專案名稱（例如「山城小旅行」）與畫面數量。
- ⚠️ **若找不到 `stitch` 工具**：請確認設定已放在 `.agents/plugins/stitch/`（內含 `plugin.json` 與 `mcp_config.json`），在 **Customizations → Installed** 確認啟用後**開一個新對話**重試。
- ⚠️ **若回傳 `Unauthorized` 錯誤**：請確認 `X-Goog-Api-Key` 完整且沒有多餘空白；若電腦先前曾在全域 `~/.gemini/config/mcp_config.json` 設過舊的同名 `stitch` 伺服器，請先移除舊的全域設定再重開新對話，避免被舊金鑰蓋過去。

### Stitch MCP 實作情境（直接貼給 Antigravity 跟著做）

接上 Stitch MCP 後，不用死背工具名稱，直接挑下面任一個情境複製 Prompt 貼給 Antigravity，就能體驗不同功能的實作流程：

#### 情境 1：盤點雲端專案與畫面
- **什麼時候用**：準備接手改版前，直接在 Antigravity 快速看清 Stitch 帳號有哪些專案與頁面。
- **對應工具**：`list_projects`、`list_screens`
- **實作 Prompt**：
  ```text
  請用 stitch MCP 列出我帳號裡的所有專案，並幫我查詢「山城小旅行」專案裡每個畫面的名稱、ID 與桌機／手機裝置類型（只要查詢回報，不要修改）。
  ```

#### 情境 2：帶著 DESIGN.md 從零開新專案並生出首頁
- **什麼時候用**：已經做好風格規範檔（如 `DESIGN.md`、`編輯雜誌風.md`），想直接在 Stitch 建立新專案並套用風格產出第一頁。
- **對應工具**：`create_project`、`create_design_system`、`generate_screen_from_text`
- **實作 Prompt**：
  ```text
  請用 stitch MCP 幫我完成以下步驟：
  1. 建立一個新的 Stitch 專案，名稱叫「MCP 實戰練習」。
  2. 讀取專案裡的 @DESIGN.md，建立成這個專案的設計系統。
  3. 套用剛剛的設計系統，為「MCP 實戰練習」產生一頁桌機版的手沖咖啡店首頁。
  ```

#### 情境 3：保留原稿，一次變出 3 種設計變體比稿
- **什麼時候用**：想比較不同排版構圖或配色方向，但不想把原本滿意的畫面蓋掉。
- **對應工具**：`generate_variants`
- **實作 Prompt**：
  ```text
  請用 stitch MCP 的 generate_variants，保留我目前選定的首頁原稿不動，另行產生 3 個不同版面配置與配色的設計變體，並幫我比較三個版本的差異重點。
  ```

#### 情境 4：用一句話做大方向改版（新增整塊區塊）
- **什麼時候用**：需要調整整體版面結構、換視覺風格，或在頁面多加一整塊新內容區。
- **對應工具**：`edit_screens`
- **實作 Prompt**：
  ```text
  請用 stitch MCP 的 edit_screens，幫我在目前的首頁畫面裡，於主要特色卡片下方新增一個「學員真實好評」的三欄卡片區塊，維持原本的字體與配色風格。
  ```

#### 情境 5：下載頁面 → 用內建 Chrome 打開精修 → 寫回更新 Stitch（精準不跑版）
- **什麼時候用**：只想微調特定文字、按鈕顏色、間距或小元件，**不想讓 AI 整頁重新生成而跑版**，改完還想把成果同步回 Stitch 畫布。
- **對應工具**：`get_screen` → Antigravity 內建 Chrome（Built-in Chrome） → `update_screen`
- **步驟 A｜下載並用內建 Chrome 打開修改**：
  ```text
  請用 stitch MCP 的 get_screen，把我目前的 Stitch 首頁 HTML 與截圖下載到 ./stitch-edit 資料夾。
  接著啟動本機預覽並用 Antigravity 內建 Chrome 打開這個頁面，幫我把主按鈕文字改成「立即預約」、背景改成深綠色，讓我在內建 Chrome 確認效果。
  ```
- **步驟 B｜確認滿意後寫回 Stitch**：
  ```text
  內建 Chrome 上的畫面我確認沒問題了！請用 stitch MCP 的 update_screen，把 ./stitch-edit 裡修改後的 HTML 精準上傳更新回原本的 Stitch 畫面（不要重新生成，保持其他區塊不動）。
  ```

#### 情境 6：調整設計系統，一鍵替整個專案「換膚」
- **什麼時候用**：品牌主色或字體規則臨時修改，不想一頁一頁手動重改。
- **對應工具**：`list_design_systems`、`update_design_system`、`apply_design_system`
- **實作 Prompt**：
  ```text
  請用 stitch MCP 查出「MCP 實戰練習」目前使用的設計系統，將品牌主色改成赤陶橘（#C85A32）並更新設計系統，再用 apply_design_system 一鍵套用到這個專案的所有畫面。
  ```

> [!TIP]
> **三種修改畫面情境怎麼選？** 大方向改版選 **情境 4（`edit_screens`）**；下載後在內建 Chrome 精修、不想重生成跑版選 **情境 5（`update_screen`）**；想留著原稿多看幾個版本比較選 **情境 3（`generate_variants`）**。

---

## 步驟 4：請 Antigravity 用「專案層級 Plugin」安裝官方 Stitch Skills

接上 MCP 後，建議再幫 Antigravity 裝上 Google 官方技能包 **[google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills)**。官方倉庫直接提供 3 個可獨立開關的 Plugin（`stitch-design`、`stitch-build`、`stitch-utilities`，共 16 個技能），同樣裝在目前專案的 `.agents/plugins/`，裝好後 AI 就會懂得寫出高品質 Stitch Prompt、管理 `DESIGN.md`，並把 Stitch 畫面轉成乾淨的本機網頁元件。

### 如何安裝（專案層級 Plugin，可手動開關）

**方法 1（推薦）：直接貼 Prompt 請 Antigravity 安裝成專案 Plugin**

```text
請幫我從 https://github.com/google-labs-code/stitch-skills 用「專案層級 Plugin」方式安裝 Google 官方 Stitch Skills（不要全域安裝，讓我可以在 Antigravity App 手動開關）：
1. 請下載該倉庫，將裡面的 3 個官方 Plugin 資料夾（plugins/stitch-design、plugins/stitch-build、plugins/stitch-utilities）安裝到本專案的 .agents/plugins/ 目錄（安裝完畢後清理暫存下載檔）。
2. 安裝完成後，確認這 3 個 Plugin 是否都已偵測到，列出各自包含的技能，並提醒我怎麼在 Customizations → Installed 手動開啟或關閉它們。
```

**方法 2（選用，macOS / Linux 終端機一行安裝）**

```bash
git clone --depth 1 https://github.com/google-labs-code/stitch-skills.git /tmp/stitch-skills \
  && mkdir -p .agents/plugins \
  && cp -R /tmp/stitch-skills/plugins/stitch-design /tmp/stitch-skills/plugins/stitch-build /tmp/stitch-skills/plugins/stitch-utilities .agents/plugins/ \
  && rm -rf /tmp/stitch-skills
```

### 如何手動開關（平常不用時關掉）

在側邊欄 **Customizations → Installed** 可以看到本專案的 `Google Stitch MCP` 與 `stitch-design`、`stitch-build`、`stitch-utilities` 四個 Plugin，可隨時手動關閉，且切到其他專案時不會被載入。

### 測試 Skills 是否載入成功

安裝完成後，先開一個新對話，再貼上這段指令確認 `.agents/plugins/` 裡的 3 個官方 Plugin 是否都已就緒：

```text
請檢查本專案 .agents/plugins/ 裡已安裝的 Stitch 官方 Plugins（stitch-design、stitch-build、stitch-utilities），列出各個 Plugin 載入了哪些技能與簡短用途（只要查詢回報，不要修改任何檔案）。
```

### 官方 Stitch Skills 有哪些功能？（核心功能列表與測試 Prompt）

下面精選 8 個網頁 UI/UX 實戰最常用的官方技能，你可以直接複製右欄的測試 Prompt 貼給 Antigravity 試用：

| 技能名稱 | 幫你做到什麼 | 可以直接貼給 Antigravity 的測試 Prompt |
| :--- | :--- | :--- |
| **`enhance-prompt`** | 把一句簡單想法，自動補齊成 Stitch 畫得漂亮的完整 UI/UX Prompt | `請用 enhance-prompt 技能，幫我把「做一個手沖咖啡店的訂購首頁」改寫成適合 Stitch 的完整設計 Prompt。` |
| **`taste-design`** | 產出質感講究、避開「AI 樣板味」的進階 `DESIGN.md` | `請用 taste-design 技能，幫我建立一份克制配色、排版講究的高質感 DESIGN.md。` |
| **`generate-design`** | 用文字或參考圖生成新畫面、修改指定區塊，或一次產出多組設計變體 | `請用 generate-design 技能，在「MCP 測試專案」裡把首頁產生 3 個不同版面配置的設計變體。` |
| **`manage-design-system`** | 將本機的 `DESIGN.md` 上傳建立成 Stitch 設計系統並套用到全部畫面 | `請用 manage-design-system 技能，讀取專案裡的 @DESIGN.md，上傳到 Stitch 並套用到目前專案的所有畫面。` |
| **`design-md`** | 分析現有的 Stitch 專案畫面，自動反推出語意清楚的標準 `DESIGN.md` | `請用 design-md 技能，分析我的 Stitch 專案「山城小旅行」，整理並輸出成一份 DESIGN.md。` |
| **`code-to-design`** | 把本機既有的前端網頁程式碼反向匯入 Stitch，變成可繼續設計編輯的畫面 | `請用 code-to-design 技能，把 ./src 裡的現有網頁匯入 Stitch，建立一個新專案「現有網頁改版」。` |
| **`react-components`** | 把 Stitch 畫面轉成結構乾淨的 React 元件與設計系統變數，並可同步最新設計更新 | `請用 react-components 技能，把 Stitch 專案「山城小旅行」的畫面轉成本機 React 元件並保留所有顏色與字型變數。` |
| **`stitch-loop`** | 依單一需求自動規劃並反覆迭代，一次產出完整多頁網站 | `請用 stitch-loop 技能，幫我規劃並產出一個包含首頁、作品集、關於我、聯絡方式的 4 頁個人作品集網站。` |

> [!NOTE]
> 官方技能包共收錄 16 個技能。除了上表 8 個網頁實戰核心技能外，還包含 `shadcn-ui`（shadcn 元件整合）、`react-native`（手機 App）、`remotion`（產品展示影片）、`react-vite-dashboard`（儀表板）以及輔助流程技能（`site-md`、`extract-design-md`、`extract-static-html`、`upload-to-stitch`）。建議 3 個官方 Plugin 一次裝齊，避免部分技能因相依關係無法運作；平常不用的包再手動關閉即可。

---

## 實戰演練：用一句話從風格規範做到本機網頁

準備好前面單元產出的風格規範檔（例如 `編輯雜誌風.md` 或定案的 `DESIGN.md`），在 **Antigravity App** 貼上這段指令：

```text
請搭配 Stitch MCP 與 stitch-skills，幫我完成以下流程，每一步停下來讓我確認再往下：
1. 讀取我資料夾裡的 @編輯雜誌風.md（或 @DESIGN.md），推上 Stitch 建立設計系統。
2. 建立一個新 Stitch 專案「（你的專案名稱）」，產生首頁桌機版與 3 個不同設計變體讓我選。
3. 我選定其中 1 個變體後，補齊手機版並把程式碼下載回本機。
4. 用 react-components（或整理成響應式 HTML/CSS）轉成本機可預覽的網頁專案，保留設計系統的所有顏色、字型與圓角變數。
5. 啟動本機預覽伺服器，準備好讓我用內建 Chrome 檢查與局部修改。
```

> [!TIP]
> **局部小細節不用回頭重跑 Stitch**：轉成本機網頁之後，下一章我們直接在 **Antigravity 內建 Chrome** 邊看畫面邊點選元件修改，既精準又不會消耗 Stitch 每日額度。

---

## 自我檢核

- [ ] 我的電腦已經安裝好 Node.js（`node -v` 與 `npx -v` 都有版本號）。
- [ ] 我已經請 Antigravity 建立專案層級 Plugin `.agents/plugins/stitch/`（已加入 `.gitignore`），在 **Customizations → Installed** 確認啟用並開新對話後，成功列出我的 Stitch 專案。
- [ ] 我已經在 `.agents/plugins/` 安裝 `stitch-design`、`stitch-build`、`stitch-utilities` 三個官方技能 Plugin，並能帶著自己的風格規範檔把 Stitch 畫面轉成本機網頁。

---

[下一章：07. 用 Antigravity 內建 Chrome 視覺化精修局部設計 →](../07_Antigravity內建Chrome視覺化局部精修)
