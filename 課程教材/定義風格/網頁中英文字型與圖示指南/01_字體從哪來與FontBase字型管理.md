# 01. 字體從哪來與 FontBase 字型管理

> 在挑選字型之前，先搞懂一件事：**Figma、pen.dev、Stitch、Claude Design 與真實網頁「拿字體的地方」並不一樣**。摸清楚規則，才不會遇到「設計稿好好的、轉成網頁卻跳回新細明體」的窘境。

---

## 一、先搞懂：4 大 AI 設計工具與網頁的字體從哪來？

在課程流程中，我們通常會先用 AI 設計工具畫出設計稿，確認後再請 AI 轉成真實網頁。不同工具讀取字體的方式如下表：

| 階段與工具 | 字體從哪裡來？ | 電腦要裝字型嗎？ | 如何讓 AI 用對字體？ |
| :--- | :--- | :---: | :--- |
| **1. Claude Design**<br>（Artifacts 設計畫布） | 本質是即時網頁，**從網路 CDN 即時下載** | ❌ 不用 | 在 `DESIGN.md` 或 Prompt 指定字型，並要求加入 Google Fonts `<link>`（或 B 區 `emfont` CDN） |
| **2. Google Stitch** | **內建 Google Fonts 雲端字庫** | ❌ 不用 | 只認得 **A 區 Google Fonts**（不支援 B 區自架字型）；在 `DESIGN.md` 寫英文正式名（如 `Noto Serif TC`）即可自動套用 |
| **3. Figma × MCP**<br>（AI 控制 Figma） | Google Fonts 雲端字庫 ＋ **你電腦本機安裝的字型** | ✅ **強烈建議安裝** | Figma 桌面版最挑剔字型名稱；先在電腦裝好字型，並在 `DESIGN.md` 寫英文正式名（如 `Noto Sans TC`），AI 透過 MCP 寫入才不會報錯 |
| **4. pen.dev（Pencil）**<br>（`.pen` 向量畫布） | Google Fonts 雲端字庫 ＋ **你電腦本機安裝的字型** | ⭕ A 區不用裝；<br>B 區**要裝到電腦** | AI 會直接讀取 `DESIGN.md` 的 `fontFamily` 套用到 `.pen` 文字節點；用 `browser` 節點預覽時則從網路 CDN 下載 |
| **5. 最後轉成真實網頁**<br>（HTML / React） | 訪客打開網頁時，**瀏覽器自動從網路 CDN 下載** | ❌ 訪客不用裝 | 設計稿本身**不會夾帶字型檔**！轉網頁時必須讓 AI 自動在 HTML `<head>` 或 CSS 補上 Google Fonts `<link>` 或 `emfont` CDN |

> [!TIP]
> **一句話記住差別**：
> - **畫設計稿時**（Figma / pen.dev）：看的是「你電腦裡有沒有裝這套字型」。
> - **轉成網頁後**（HTML / React）：看的是「程式碼裡有沒有寫網路 CDN 下載網址」。

---

## 二、本機字型管理必備軟體：FontBase 安裝與操作指南

一套繁體中文字型動輒 10～20 MB，如果把幾十套字型全部直接塞進系統，不僅容易讓電腦變慢，將來想整理或移除也很麻煩。

為了在 **Figma 桌面版、pen.dev 或其他桌面軟體** 中順暢使用推薦字型，本課程統一使用免費跨平台字型管理軟體 **[FontBase](https://fontba.se/)**（支援 macOS ／ Windows ／ Linux）。下載並安裝打開後，就能開始管理所有字型。

### 如何把字型加入 FontBase？

- **Google Fonts 字型（A 區）**：FontBase 左側 `PROVIDERS → Google` 已內建大部分 Google Fonts，直接搜尋即可預覽與啟用，不必手動下載檔案。
- **台灣在地開源字型（B 區）**：從下一章的字型表格下載 `.ttf` 或 `.otf` 字型檔（若是壓縮檔請先解壓縮，並選擇 `-otf.zip` 獨立字型檔），直接將字型檔或資料夾**拖拉進 FontBase 視窗**（或點擊左下角 `+ Add`）即可匯入。

---

## 三、學生必懂的 3 個 FontBase 核心操作

### 1. 虛擬收藏集 `COLLECTIONS` 與實體資料夾的位置

- **左側 `COLLECTIONS`（虛擬分類清單）**：就像音樂播放清單一樣，你可以自己新增一個分類（例如「課程字型」或「台灣字型」），把常用的字型拖進去集中管理，不會搬動原本的檔案。
- **電腦裡的實體檔案位置**：當你把字型拖進 FontBase 時，它會自動將字型檔**複製一份**到家目錄下的 `FontBase` 專屬資料夾：
  - macOS：`/Users/你的帳號/FontBase/`
  - Windows：`C:\Users\你的帳號\FontBase\`
  - 你隨時可以在左下角齒輪 Settings → `Root folder` 查看路徑，或在左側最下方展開 `FOLDERS` 檢視。匯入完成後，原本「下載項目（Downloads）」裡的字型檔或壓縮包就可以放心刪除。

### 2. 什麼是 `Active`？（綠色圓點 `●` vs. 空心圓圈 `○`）

- **空心圓圈 `○`（Inactive 未啟用）**：字型只是先收進 FontBase 裡，**電腦系統、Figma 與 pen.dev 還看不到它**，不會佔用系統資源。
- **綠色實心圓點 `●`（Active 已啟用）**：點擊字型（或左側整個 Collection／資料夾）前面的圓圈，讓它亮起**綠色實心圓點 `●`**，就等同於把這套字型掛載進電腦，Figma 桌面版與 pen.dev 立刻就能在字型選單選到它！（左側上方的 `● Active` 可一覽目前所有啟用中的字型）。
- **使用提醒**：設計時請讓 FontBase 保持在背景開啟；若將 FontBase 完全關閉退出（Quit），綠燈字型會暫時從系統卸載，下次打開就會恢復。

### 3. 如何查出字型真正的「英文正式名稱」？（`Details`）

字型的「檔案名稱」常常和「內部正式名稱」不同（例如檔名是 `ChenYuluoyan-2.0-Thin.ttf`，內部正式名稱卻是 `ChenYuluoyan 2.0` 或 `ChenYuluoyan 2.0 Thin`）。只要少一個空格或大小寫不對，Figma MCP 與 AI 就會找不到字。

- **查詢步驟**：在 FontBase 下方預覽輸入框打一段中英測試文字並**選取文字** → 點進該字型 → 切換到上方的 **`Details`**（或查看 **`Styles`** 頁籤下的各字重名稱），就能查到這套字型真正的 `Font Family`／`Preferred Family`，方便填進 `DESIGN.md` 給本機設計軟體使用。

> [!WARNING]
> **千萬別拿 FontBase `Details` 的名稱去拼 emfont 網址！**
> FontBase 查到的名稱（例如 `ChenYuluoyan 2.0 Thin` / `ChenYuluoyan 2.0`）**只給電腦本機軟體（Figma / pen.dev）使用**。做網頁要透過 **emfont CDN** 載入時，emfont 有自己獨立的網頁字型 ID（例如辰宇落雁體在 emfont 叫做 `ChenYuLuoYan`，沒有 `2.0` 也沒有 `Thin`）。下一章會教你怎麼直接複製正確的 emfont ID 給 AI。

<details>
<summary>💡 補充：如果暫時不想安裝 FontBase，如何直接安裝進 macOS ／ Windows 系統？</summary>

1. **macOS**：選取 `.ttf` 或 `.otf` 字型檔，按兩下打開「字體簿（Font Book）」點擊右下角 **「安裝」**，或直接把字型檔拖進字體簿清單。
2. **Windows**：在檔案總管全選所有 `.ttf` 或 `.otf` 字型檔 → 按滑鼠右鍵 → 點選 **「安裝」**（或拖進「設定 → 個人化 → 字型」）。
3. **重開設計軟體**：直接安裝進系統後，記得重新啟動 Figma 桌面版或 pen.dev，新字型才會出現在選單中。

</details>

---

## 自我檢核

- [ ] 我知道「設計畫布」看的是本機字型，「真實網頁」看的是網路 CDN。
- [ ] 我已經安裝 FontBase，並能區分空心圓圈 `○`（未啟用）與綠色圓點 `●`（已啟用）。
- [ ] 我知道怎麼透過 FontBase 的 `Details` 查出字型真正的內部正式名稱。

---

[下一章：02. 繁體中文與英文字型推薦與 emfont 載入 →](./02_繁體中文與英文字型推薦與emfont載入.md)
