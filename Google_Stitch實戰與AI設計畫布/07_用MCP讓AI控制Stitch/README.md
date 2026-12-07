# 07. 在 Antigravity App 串接 Stitch MCP 與官方 Stitch Skills

> 前幾章我們都在 Stitch 網頁畫布上操作。這一章把 Stitch 直接接進 **Antigravity App**，透過 **Stitch MCP** 與 Google 官方開源的 **Stitch Skills**，讓你帶著前一單元做好的風格規範（`DESIGN.md` 或風格 `.md`），在同一個工作台裡自動化生成畫面、拉回程式碼並轉成乾淨的網頁元件。

---

## 觀念：為什麼要在 Antigravity App 接 Stitch MCP？

![你的 AI 工具透過 Stitch MCP Server 呼叫工具，建立專案、產生與修改畫面](./images/mcp-flow.svg)

以前做設計要開 Stitch 網頁、匯出 ZIP、再手動把 HTML 貼給寫程式的 AI。接上 **Stitch MCP（Model Context Protocol）** 後，Antigravity App 可以直接操控你的 Stitch 雲端畫布；再搭配 Google 官方的 **Stitch Skills**，Antigravity 不只會叫工具，還懂得怎麼把 Stitch 畫面正確轉成結構乾淨、符合設計規範的網頁程式碼。

**常用 Stitch MCP 工具：**

| 工具 | 做什麼 |
| :--- | :--- |
| `create_project` | 建立新的 Stitch 專案 |
| `list_projects`、`get_project` | 列出既有專案、讀取專案與設計系統 |
| `list_screens`、`get_screen` | 列出所有畫面、讀取單一畫面的預覽圖與程式碼 |
| `generate_screen_from_text` | 依 Prompt 產生新畫面，可指定裝置類型（桌機／手機／平板） |
| `edit_screens` | 在 Stitch 端修改既有畫面 |
| `generate_variants` | 一次產生 1～5 個不同創意幅度或面向的變體 |
| `create_design_system_from_design_md`、`apply_design_system` | 直接把本地的 `DESIGN.md`（或風格 `.md`）推上 Stitch 建立設計系統並套用到畫面 |

**什麼時候留在 Stitch 網頁？什麼時候進 Antigravity App？**

- **Stitch 網頁**：還在發想風格、要用眼睛並排比較很多變體時。
- **Antigravity App（MCP ＋ Skills）**：已經在前一單元選定風格規範（或有現成需求書），要批次生成畫面、快速轉成本機 HTML／React 網頁，並準備進下一章用內建 Chrome 視覺化精修局部設計時。

---

## 動手操作：在 Antigravity App 連接 Stitch MCP

### 步驟 1：取得 Stitch API Key

1. 登入 Google Stitch，在個人設定（Settings）找到 **API Key**，建立一組金鑰。
2. **把金鑰當成密碼保管**：絕對不要貼在聊天室、不要放進 GitHub、不要留在截圖裡。

### 步驟 2：在 Antigravity App 建立 Stitch MCP（全域、專案或 Plugin 層級）

Antigravity 同時支援**全域層級**與**專案層級**的 MCP 設定（格式完全相同），不需要一定是全域；你也可以依需求打包成 Plugin：

| 層級 | 適用情境 | 設定檔路徑 |
| :--- | :--- | :--- |
| **全域層級（Global）** | 個人練習最推薦——套用到本機所有專案，設定一次就能呼叫 Stitch MCP | macOS / Linux：`~/.gemini/config/mcp_config.json`<br>Windows：`C:\Users\<使用者名稱>\.gemini\config\mcp_config.json` |
| **專案層級（Workspace）** | 只在目前專案生效（同名時優先於全域），適合專案專屬設定或跟著 Git 與團隊共享 | `<專案根目錄>/.agents/mcp_config.json` |
| **Plugin 打包** | 想把 MCP 與專屬 Rules、Skills、Hooks 打包成同一個套件來開關或分享（需搭配 `plugin.json`） | 專案：`.agents/plugins/<plugin名稱>/mcp_config.json`<br>全域：`~/.gemini/config/plugins/<plugin名稱>/mcp_config.json` |

1. 打開 **Antigravity App**，從左側邊欄 **Customizations → Installed → MCP Servers**（或對話面板選單 `...` → **MCP Servers**）即可管理設定。
   > 註：透過 Antigravity App／IDE 介面新增 MCP 或執行 `agy mcp add` 時，預設會寫入**全域**的 `~/.gemini/config/mcp_config.json`；若要限定只在目前專案生效，建議直接手動在專案根目錄建立並維護 `.agents/mcp_config.json`。
2. 依 [Stitch MCP 官方設定說明](https://stitch.withgoogle.com/docs/mcp/setup) 加入 Stitch MCP。本機 Stdio 橋接（`stitch-mcp`）寫法如下：

```json
{
  "mcpServers": {
    "stitch": {
      "command": "npx",
      "args": ["-y", "stitch-mcp"],
      "env": {
        "STITCH_API_KEY": "${STITCH_API_KEY}"
      }
    }
  }
}
```

> 若改用遠端端點（`https://stitch.googleapis.com/mcp`），Antigravity 支援 **Streamable HTTP**（在 `mcp_config.json` 中使用 `serverUrl` 或 `url` 搭配 `headers` 帶入認證），不支援舊版 HTTP+SSE。

> [!TIP]
> **機密資訊安全提醒**：建議先把金鑰存在本機環境變數 `STITCH_API_KEY`（例如寫在 `~/.zshrc`），`mcp_config.json` 裡只寫 `${STITCH_API_KEY}`。若要將 `.agents/mcp_config.json` 推上 Git 分享給團隊，切勿在 `env` 或 `headers` 直接寫死個人 API Key；若是僅供本機使用且含密鑰的設定檔，記得加入 `.gitignore`。

*(若同時使用 Claude Code、Gemini CLI 或 Cursor，也可依 Stitch 官方文件套用相同設定；Antigravity MCP 完整規格可參考 [Model Context Protocol (MCP) - Antigravity Docs](https://antigravity.google/docs/mcp)。)*

### 步驟 3：確認連線成功

重新整理或重開 Antigravity App 後，在對話框輸入：

```text
請用 Stitch MCP 列出我在 Stitch 上的所有專案，以及每個專案目前有哪些畫面。
```

只要 Antigravity 成功列出你在前面章節建立的「山城小旅行」專案，代表 MCP 已經接通。

---

## 步驟 4（關鍵）：安裝 Google 官方 Stitch Skills

只接上 MCP，AI 知道怎麼「呼叫工具」，但未必知道怎麼把模糊需求改寫成好 Prompt，或把 Stitch 產出的大量 Tailwind HTML 整理成好維護的網頁。Google Labs 開源了專屬技能包 **[google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills)**，推薦直接裝進 Antigravity：

### 安裝方式（二選一）

- **方式 A（請 Antigravity 直接看網址安裝）**：把下面這段話貼給 Antigravity App：

```text
請幫我從這個 GitHub 倉庫安裝 Google 官方的 stitch-skills：
https://github.com/google-labs-code/stitch-skills

請依我的需求安裝到專案的 .agents/skills/（或全域 ~/.gemini/config/skills/），包含 enhance-prompt、design-md、react-components 與 stitch-loop，安裝完告訴我實際存放路徑與呼叫方式。
```

- **方式 B（終端機 CLI 一行指令）**：

```bash
# 安裝到全域（或去掉 -g 安裝在目前專案）
npx skills add google-labs-code/stitch-skills --skill enhance-prompt --skill design-md --skill react-components -g
```

*(若要讓專案內所有成員共用，建議不加 `-g`，直接裝在專案目錄 `.agents/skills/` 下跟著 Git 走。)*

### 最實用的 Stitch Skills 清單

| 技能名稱 | 主要功用 | 什麼時候叫它 |
| :--- | :--- | :--- |
| `enhance-prompt` | 把簡短模糊的想法改寫成五要素俱全的 Stitch 專屬 Prompt | 下指令生畫面之前，先幫自己把 Prompt 補齊 |
| `design-md` | 從既有 Stitch 畫面整理或對齊標準 `DESIGN.md` | 需要把 Stitch 畫布風格反推成設計規範時 |
| `react-components` | 把 Stitch 輸出的 HTML／Tailwind 拆解成模組化 React 元件與乾淨 CSS Token | 準備進入本地網頁開發與視覺化局部精修時 |
| `stitch-loop` | 依序自動化接力產生多頁網站，每步更新進度接力檔 | 想讓 Agent 一次串起多頁網站結構時 |
| `taste-design` | 檢查畫面排版與視覺品味，減少 AI 公版味 | 產出初稿後想做第一輪設計自我體檢時 |

> 實際技能清單以 `google-labs-code/stitch-skills` 最新版本為準。

---

## 實戰演練：用 Antigravity App 跑通 Stitch 工作流

### 範例 A：讀取並盤點現有 Stitch 專案

<details>
<summary>📋 Prompt（貼給 Antigravity App）</summary>

```text
請使用 Stitch MCP 讀取我 Stitch 上的「山城小旅行」專案：
1. 列出所有畫面的名稱與裝置類型（桌機／手機）。
2. 找出只有桌機版、還沒有手機版的頁面。
3. 檢查各畫面的導覽列與頁尾是否一致，列出不一致的地方。
先回報結果就好，不要修改任何東西。
```

</details>

**換你判斷：** Antigravity 找到的問題，你在第 05 章用眼睛看的時候有發現嗎？哪些是人工檢查容易漏掉的？

---

### 範例 B：批次補齊所有頁面的手機版

<details>
<summary>📋 Prompt（貼給 Antigravity App）</summary>

```text
請在「山城小旅行」專案中，為每一個還沒有手機版的桌機頁面，用 Stitch MCP 產生對應的手機版（MOBILE）：
- 內容與桌機版完全相同，只調整版面：單欄、導覽列改漢堡選單、主要按鈕固定在畫面底部。
- 畫面名稱用「頁面名稱 - 手機」。
每完成一頁就先讓我看畫面預覽圖，確認沒問題再繼續下一頁。
```

</details>

---

### 範例 C（核心）：帶著前一單元的風格 `.md` / `DESIGN.md`，一口氣生成並轉成本機網頁

學完〈建立自己的 DESIGN.md〉後，你手邊可能已經有依風格命名的規範檔（例如 `編輯雜誌風.md`、`柔和療癒風.md` 或定案的 `DESIGN.md`）。現在在 Antigravity App 裡直接把它交給 Stitch MCP ＋ `stitch-skills`：

<details>
<summary>📋 Prompt（在 Antigravity App 執行）</summary>

```text
請搭配 Stitch MCP 與 stitch-skills，幫我完成以下設計到網頁流程，每一步停下來等我確認再往下：
1. 先讀取我專案裡的 @編輯雜誌風.md（或 @DESIGN.md），用 Create Design System From Markdown 推上 Stitch 建立設計系統。
2. 建立新專案「（你的專案名稱）」，套用該設計系統產生「首頁」桌機版，並產生 3 個 Explore 變體讓我挑選。
3. 我選定其中 1 個變體後，補齊其餘頁面（或手機版）並下載程式碼與截圖。
4. 使用 react-components（或整理成純淨的響應式 HTML/CSS）把定稿轉成本機可運行的網頁專案，所有顏色、字型與圓角都必須保留設計系統變數。
5. 啟動本機預覽伺服器，準備好讓我用內建 Chrome 檢查與局部精修。
```

</details>

> [!IMPORTANT]
> **保留「每一步先停下來給我看」的節奏**：自動化不代表放手不管。挑選變體與檢查手機版仍要由你拍板；轉成本機專案之後，下一章我們就要用 **Antigravity 內建 Chrome** 直接在畫面上做視覺化局部精修！

---

### 範例 D：先用 `enhance-prompt` 強化需求描述

第 02 章學了好 Prompt 的五個部分，遇到想不到怎麼寫細節時，可以先叫 `enhance-prompt` 技能幫你改寫：

<details>
<summary>📋 Prompt</summary>

```text
請使用 enhance-prompt 技能，把下面這句需求改寫成適合給 Stitch 產生畫面的完整 Prompt：
「幫我做一個二手教科書交換網站首頁，給大學生用。」
改寫後先給我看，並說明你補了哪些部分，我確認後再用 Stitch MCP 產生畫面。
```

</details>

---

### 範例 E（選做）：用 Stitch SDK 寫批次腳本

如果需要對大量固定頁面做自動化生成，也可以使用官方 `@google/stitch-sdk`（`npm install @google/stitch-sdk`），在 Node.js 腳本裡讀取環境變數 `STITCH_API_KEY` 與 `STITCH_PROJECT_ID`，批次呼叫 `project.generate(prompt, "MOBILE")`、`screen.edit(...)` 或 `screen.variants(...)`，詳情可參考 `@google/stitch-sdk` 官方說明。

---

## 常見錯誤

- **把 `STITCH_API_KEY` 直接寫死在設定檔後推上 GitHub**：這等於把帳號交給別人。請務必改用環境變數 `${STITCH_API_KEY}`，並確認 `.gitignore` 有排除金鑰檔。
- **安裝了 `stitch-skills` 卻沒有在 Prompt 點名或用 `@` 帶入規範檔**：剛開始使用時，明確在指令提到要使用 `react-components` 或 `enhance-prompt`，觸發率會準確得多。
- **想用 MCP 的文字指令一路修完所有小像素誤差**：Stitch MCP 適合開局、多頁生成與批次變體；轉成本機網頁之後，局部微調請直接進下一章用 Antigravity 內建 Chrome 視覺化修改，既快又省 Stitch 額度。

## 自我檢核

- [ ] 我已經在 Antigravity App 設定好 Stitch MCP，並能列出自己的 Stitch 專案。
- [ ] 我已經安裝官方 `stitch-skills`，知道 `enhance-prompt`、`design-md` 與 `react-components` 各自負責哪一段流程。
- [ ] 我能帶著前一單元的風格規範檔，透過 Stitch MCP 生成畫面並轉成本機可運行的網頁專案。

---

[下一章：08. 用 Antigravity 內建 Chrome 視覺化精修局部設計 →](../08_Antigravity內建Chrome視覺化局部精修)
