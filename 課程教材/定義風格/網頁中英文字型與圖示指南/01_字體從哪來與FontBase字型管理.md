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
| **4. pen.dev（Pencil）**<br>（`.pen` 向量畫布） | 字型選單中的可用字型及匯入目前文件的自訂字型（Custom Fonts） | 不必先安裝到系統 | 在 `DESIGN.md` 指定字型名稱與字重，請人工智慧（AI）套用後，在 `Typography` 檢查結果。 |
| **5. 最後轉成真實網頁**<br>（HTML / React） | 訪客打開網頁時，**瀏覽器自動從網路 CDN 下載** | ❌ 訪客不用裝 | 設計稿本身**不會夾帶字型檔**！轉網頁時必須讓 AI 自動在 HTML `<head>` 或 CSS 補上 Google Fonts `<link>` 或 `emfont` CDN |

> [!TIP]
> **一句話記住差別**：
> - **畫設計稿時**（Figma / Pencil）：先確認設計工具的字型選單中有沒有需要的字型與字重。
> - **轉成網頁後**：確認訪客的瀏覽器能取得指定字型。匯入 Pencil 的字型不會自動部署到網站。

### 在 Pencil 匯入自訂字型

1. 選取文字，在文字排版區（`Typography`）開啟字型選單。若已找到需要的字型與字重，直接選用即可。
2. 若找不到，點選新增自訂字型（`Add custom fonts`）。若這份文件已匯入過字型，請選管理自訂字型（`Manage custom fonts`）。
3. 選取或拖入 `.ttf`、`.otf`、`.woff` 或 `.woff2` 字型檔，按下儲存（`Save`）。回到文字排版區選用字型，確認中英文顯示與換行位置。

> [!IMPORTANT]
> 匯入的字型**只在目前這份文件中可用**。搬移或分享設計稿時，請將匯入的字型檔與 `.pen` 檔一起保留。詳見 [Pencil 官方字型操作說明](https://docs.pencil.dev/core-concepts/drawing-and-editing#text-and-fonts)。

---

## 二、本機字型管理必備軟體：FontBase 安裝與操作指南

一套繁體中文字型動輒 10～20 MB，如果把幾十套字型全部直接塞進系統，不僅容易讓電腦變慢，將來想整理或移除也很麻煩。

如果只在 Pencil 的單一文件使用自訂字型，可以直接匯入。若還想在 Figma 桌面版或其他桌面軟體使用本機字型，本課程示範用 [FontBase](https://fontba.se/) 集中管理字型（支援 macOS、Windows 與 Linux）。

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
  - 你隨時可以在左下角齒輪 Settings → `Root folder` 查看路徑，或在左側最下方展開 `FOLDERS` 檢視。清理下載項目前，請確認 Pencil 文件或 FontBase 監控資料夾（Watched Folder）是否仍需原始字型檔。

### 2. 什麼是 `Active`？（綠色圓點 `●` vs. 空心圓圈 `○`）

- **空心圓圈** `○`（未啟用，`Inactive`）：FontBase 尚未啟用這套字型。這不影響已匯入 Pencil 文件的字型。
- **綠色實心圓點** `●`（已啟用，`Active`）：點擊字型、收藏集或資料夾前的圓圈，即可讓支援本機字型的軟體使用這些字型。點選左上方的 `● Active` 可查看已啟用的字型。
- **使用提醒**：設計時請讓 FontBase 保持在背景開啟；若將 FontBase 完全關閉退出（Quit），綠燈字型會暫時從系統卸載，下次打開就會恢復。

### 3. 如何查出字型真正的「英文正式名稱」？（`Details`）

字型的「檔案名稱」常常和「內部正式名稱」不同（例如檔名是 `ChenYuluoyan-2.0-Thin.ttf`，內部正式名稱卻是 `ChenYuluoyan 2.0` 或 `ChenYuluoyan 2.0 Thin`）。只要少一個空格或大小寫不對，Figma MCP 與 AI 就會找不到字。

- **查詢步驟**：在 FontBase 下方預覽輸入框打一段中英測試文字並**選取文字** → 點進該字型 → 切換到上方的 **`Details`**（或查看 **`Styles`** 頁籤下的各字重名稱），就能查到這套字型真正的 `Font Family`／`Preferred Family`，方便填進 `DESIGN.md` 給本機設計軟體使用。

> [!WARNING]
> **千萬別拿 FontBase `Details` 的名稱去拼 emfont 網址！**
> FontBase 查到的名稱（例如 `ChenYuluoyan 2.0 Thin` / `ChenYuluoyan 2.0`）可用來查找本機字型。若在 Pencil 匯入時重新命名，請以該文件的字型選單為準。做網頁要透過 **emfont CDN** 載入時，emfont 有自己獨立的網頁字型 ID（例如辰宇落雁體在 emfont 叫做 `ChenYuLuoYan`，沒有 `2.0` 也沒有 `Thin`）。下一章會教你怎麼直接複製正確的 emfont ID 給 AI。

<details>
<summary>💡 補充：如果暫時不想安裝 FontBase，如何直接安裝進 macOS ／ Windows 系統？</summary>

1. **macOS**：選取 `.ttf` 或 `.otf` 字型檔，按兩下打開「字體簿（Font Book）」點擊右下角 **「安裝」**，或直接把字型檔拖進字體簿清單。
2. **Windows**：在檔案總管全選所有 `.ttf` 或 `.otf` 字型檔 → 按滑鼠右鍵 → 點選 **「安裝」**（或拖進「設定 → 個人化 → 字型」）。
3. **確認字型**：若 Figma 桌面版尚未顯示新字型，請重新啟動。若 Pencil 找不到字型，可直接將字型檔匯入目前文件。

</details>

---

## 自我檢核

- [ ] 我能在 Pencil 匯入自訂字型，也知道分享設計稿時要一併保留哪些檔案。
- [ ] 我已經安裝 FontBase，並能區分空心圓圈 `○`（未啟用）與綠色圓點 `●`（已啟用）。
- [ ] 我知道怎麼透過 FontBase 的 `Details` 查出字型真正的內部正式名稱。

---

[下一章：02. 繁體中文與英文字型推薦與 emfont 載入 →](./02_繁體中文與英文字型推薦與emfont載入.md)
