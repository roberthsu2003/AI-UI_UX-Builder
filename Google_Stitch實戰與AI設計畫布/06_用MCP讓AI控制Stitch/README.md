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

## 步驟 3：請 Antigravity 安裝 Stitch MCP（全域／專案二選一）

在 Antigravity App 裡，MCP 可以裝在**全域等級**或**專案等級**，兩者寫法一樣，只差在生效範圍：

| 層級 | 適合誰 | 設定檔位置 |
| :--- | :--- | :--- |
| **全域等級（個人通用）** | 設定一次，電腦上所有專案都能用 Stitch MCP（個人學習最推薦） | `~/.gemini/config/mcp_config.json` |
| **專案等級（團隊專案）** | 只在目前這個專案生效，方便跟著專案管理（同名時優先於全域） | `<專案根目錄>/.agents/mcp_config.json` |

依你想裝的層級，把對應的 Prompt 貼給 **Antigravity App**（記得把 `你的_STITCH_API_KEY` 換成剛才複製的金鑰）：

### 選項 A：安裝成「全域等級」MCP（推薦）

```text
請幫我在 Antigravity 安裝「全域等級」的 Google Stitch MCP：
1. 我目前的 Stitch API Key 是：「貼上你的_STITCH_API_KEY」。
2. 請將環境變數 STITCH_API_KEY 存進我的電腦環境（不要寫死在公開專案裡），並在 ~/.gemini/config/mcp_config.json 加入名為 stitch 的 MCP 設定（使用 npx -y stitch-mcp，環境變數引用 ${STITCH_API_KEY}）。
3. 設定完成後，請告訴我是否需要重新載入 MCP，並測試列出我 Stitch 上的專案清單確認連線成功。
```

### 選項 B：安裝成「專案等級」MCP

```text
請幫我在目前專案安裝「專案等級」的 Google Stitch MCP：
1. 我目前的 Stitch API Key 是：「貼上你的_STITCH_API_KEY」。
2. 請在本專案根目錄建立（或更新）.agents/mcp_config.json，加入名為 stitch 的 MCP 設定（使用 npx -y stitch-mcp，env 內的 STITCH_API_KEY 引用 ${STITCH_API_KEY}，不要把真實金鑰寫死在設定檔裡）。
3. 請協助確認系統環境變數 STITCH_API_KEY 已設定好，並確認 .gitignore 有排除任何含金鑰的本機暫存檔。
4. 完成後請測試列出我 Stitch 上的專案清單，確認連線成功。
```

> 只要 Antigravity 成功列出你之前做過的 Stitch 專案名稱，就代表 MCP 已經接通！

---

## 步驟 4：請 Antigravity 安裝官方 Stitch Skills

接上 MCP 後，建議再幫 Antigravity 裝上 Google 官方技能包 **[google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills)**，它會教 AI 怎麼寫出更好的 Stitch Prompt，以及怎麼把 Stitch 畫面轉成乾淨的網頁元件。

直接貼給 **Antigravity App** 安裝即可：

```text
請幫我從這個 GitHub 倉庫安裝 Google 官方的 stitch-skills：
https://github.com/google-labs-code/stitch-skills

安裝需求：
1. 安裝到我的【全域（或目前專案）】skills 目錄，包含 enhance-prompt、design-md 與 react-components。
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
- [ ] 我已經請 Antigravity 裝好全域（或專案）Stitch MCP，並成功列出我的 Stitch 專案。
- [ ] 我已經安裝 `google-labs-code/stitch-skills`，並能帶著自己的風格規範檔把 Stitch 畫面轉成本機網頁。

---

[下一章：07. 用 Antigravity 內建 Chrome 視覺化精修局部設計 →](../07_Antigravity內建Chrome視覺化局部精修)
