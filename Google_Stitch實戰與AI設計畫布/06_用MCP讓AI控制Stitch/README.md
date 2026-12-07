# 06. 在 Antigravity App 串接 Stitch MCP 與官方 Stitch Skills

> 這一章把 Google Stitch 直接接進 **Antigravity App**。設定好之後，你只要在同一個工作台裡說一句話，Antigravity 就能讀取你的風格規範、呼叫 Stitch 生成畫面，再把定稿轉成本機可運行的網頁。

![你的 AI 工具透過 Stitch MCP Server 呼叫工具，建立專案、產生與修改畫面](./images/mcp-flow.svg)

---

## 步驟 1：檢查並安裝 Node.js

執行 Stitch MCP 與安裝官方技能前，電腦需要先有 **Node.js**（會用到裡面的 `npx` 指令）。打開 **Antigravity App**，直接貼上下方這段話讓 AI 幫你檢查；如果沒有安裝，AI 會幫你裝好：

```text
請幫我檢查這台電腦是否已安裝 Node.js 與 npx（執行 node -v 和 npx -v）。
如果還沒有安裝（或版本過舊），請依照我目前的作業系統（macOS 或 Windows）幫我安裝最新的 Node.js LTS 版本，安裝完成後再檢查一次版本並告訴我結果。
```

---

## 步驟 2：取得 Google Stitch API Key

1. 登入 Google Stitch，打開右上角個人設定（Settings），建立一組 **API Key** 並複製備用。
2. 金鑰就像帳號密碼，**不要貼在公開聊天室，也不要推上 GitHub**。

---

## 步驟 3：請 Antigravity 建立「專案等級」Stitch MCP

我們**只建立專案等級的 MCP**（放在目前專案的 `.agents/mcp_config.json`），有三個優點與保護原則：

1. **不影響其他專案**：只在目前這個專案生效，不建議裝在全域，避免開別的專案時多餘連線佔用資源。
2. **不改電腦環境變數**：直接把 API Key 寫在設定檔裡就好，省去設定 `~/.zshrc` 或 Windows 環境變數的麻煩。
3. **不上傳 GitHub（必加 `.gitignore`）**：因為金鑰直接寫在 `.agents/mcp_config.json` 內，務必把這個檔案加進 `.gitignore`，推上 GitHub 時就不會外流。

把下面這段話貼給 **Antigravity App**（記得把 `貼上你的_STITCH_API_KEY` 換成剛剛複製的金鑰）：

```text
請幫我在目前專案建立「專案等級」的 Google Stitch MCP：
1. 我目前的 Stitch API Key 是：「貼上你的_STITCH_API_KEY」。
2. 不要設定電腦的系統環境變數，請直接在本專案根目錄建立（或更新）.agents/mcp_config.json，加入名為 stitch 的 MCP 設定（command 為 npx，args 為 ["-y", "stitch-mcp"]，並在 env 內直接寫入 "STITCH_API_KEY": "貼上你的_STITCH_API_KEY"）。
3. 請務必將 .agents/mcp_config.json 加入本專案根目錄的 .gitignore，並確認 git status 不會追蹤這個設定檔，避免金鑰被上傳到 GitHub。
4. 設定完成後請告訴我如何重新載入 MCP。
```

### 測試 MCP 是否連線成功

建立完 `.agents/mcp_config.json` 後，先**重新載入專案（或開一個新對話）**讓 Antigravity 載入新的 MCP 設定，再貼上這段測試指令：

```text
請使用 stitch MCP 工具，幫我列出目前 Google Stitch 帳號裡的所有專案名稱，以及每個專案裡有幾個畫面（只要查詢回報，不要修改任何內容）。
```

- ✅ **連線成功**：Antigravity 會直接列出你在 Stitch 上的專案名稱（例如「山城小旅行」）與畫面數量。
- ⚠️ **若找不到 `stitch` 工具**：請先重新開啟專案／重載 MCP，並確認 `.agents/mcp_config.json` 內的 `STITCH_API_KEY` 已完整貼上且沒有多餘空白。

### Stitch MCP 能做什麼？（功能列表與測試 Prompt）

接上 Stitch MCP 後，Antigravity 可以幫你操作下面 6 大功能。你可以直接複製右欄的測試 Prompt 試用：

| 功能 | 幫你做到什麼 | 可以直接貼給 Antigravity 的測試 Prompt |
| :--- | :--- | :--- |
| **1. 查詢專案與畫面** | 列出 Stitch 帳號裡的專案名稱、畫面與桌機／手機裝置類型 | `請用 stitch MCP 列出「山城小旅行」專案裡所有畫面的名稱與裝置類型。` |
| **2. 建立新專案** | 不用開瀏覽器，直接在 Stitch 建立新專案 | `請用 stitch MCP 建立一個新的 Stitch 專案，名稱叫「MCP 測試專案」。` |
| **3. 推上 `DESIGN.md` 建立設計系統** | 把本機的風格規範檔（如 `DESIGN.md`、`編輯雜誌風.md`）推上 Stitch 並套用 | `請讀取專案裡的 @DESIGN.md，用 stitch MCP 建立成 Stitch 設計系統並套用到這個專案。` |
| **4. 用文字產生新畫面** | 指定桌機或手機版，依需求直接生成頁面 | `請用 stitch MCP 為「MCP 測試專案」產生一頁桌機版的手沖咖啡店首頁，套用剛剛的設計系統。` |
| **5. 一次產生多種變體** | 針對既有畫面變出 2～3 個不同版型或配色版本比較 | `請用 stitch MCP 針對剛剛的首頁畫面，產生 3 個不同版面配置的變體讓我看預覽圖。` |
| **6. 修改畫面並下載程式碼／截圖** | 修改指定畫面後，直接將預覽圖與 HTML 程式碼拉回本機資料夾 | `請用 stitch MCP 把我選定的畫面主按鈕改成「立即預約」，並把截圖與 HTML 程式碼下載到 ./stitch-output 資料夾。` |

---

## 步驟 4：請 Antigravity 安裝官方 Stitch Skills

接上 MCP 後，建議再幫 Antigravity 裝上 Google 官方技能包 **[google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills)**，它會教 AI 怎麼寫出更好的 Stitch Prompt，以及怎麼把 Stitch 畫面轉成乾淨的網頁元件。

直接貼給 **Antigravity App** 安裝即可：

```text
請幫我從這個 GitHub 倉庫安裝 Google 官方的 stitch-skills：
https://github.com/google-labs-code/stitch-skills

安裝需求：
1. 安裝到本專案的 .agents/skills/ 目錄，包含 enhance-prompt、design-md 與 react-components。
2. 安裝完成後告訴我實際存放路徑，以及這三個技能該怎麼觸發使用。
```

### 你最常會用到的 3 個官方技能

| 技能名稱 | 幫你做什麼 |
| :--- | :--- |
| `enhance-prompt` | 把你的一句簡單想法，自動補齊成 Stitch 畫得漂亮的完整 Prompt |
| `design-md` | 從現有 Stitch 畫面整理或對齊成標準 `DESIGN.md` |
| `react-components` | 把 Stitch 輸出的設計轉成結構乾淨的本機網頁元件與 CSS 變數 |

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
- [ ] 我已經請 Antigravity 建立專案等級的 `.agents/mcp_config.json`（並已加入 `.gitignore`），且成功列出我的 Stitch 專案。
- [ ] 我已經安裝 `google-labs-code/stitch-skills`，並能帶著自己的風格規範檔把 Stitch 畫面轉成本機網頁。

---

[下一章：07. 用 Antigravity 內建 Chrome 視覺化精修局部設計 →](../07_Antigravity內建Chrome視覺化局部精修)
