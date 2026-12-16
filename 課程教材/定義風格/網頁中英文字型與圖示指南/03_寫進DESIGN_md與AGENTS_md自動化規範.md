# 選讀｜寫進 DESIGN.md 與 AGENTS.md 自動化規範

[課程教材](../../README.md) › [定義風格](../README.md) › [網頁中英文字型與圖示指南](./README.md) › **選讀教材**

> 選好字型只是第一步。這一章教你如何把「中英字型、emfont CDN 載入、以及 Google Material Symbols 圖示」寫進 `DESIGN.md` 與 `AGENTS.md`，讓 AI 從畫設計稿到轉成網頁全程自動照做，不再出現新細明體和廉價 Emoji。

---

## 一、如何讓 AI 在「設計 → 轉網頁」全程用對字體？

只要在 `DESIGN.md` 遵守以下兩條規則，AI 在 Figma、pen.dev、Stitch、Claude Design 與最後生成網頁時，就能一路無縫接軌：

### 規則 1：`DESIGN.md` 一律寫「英文正式名稱」

不要只寫中文「思源宋體」或「粉圓體」，請一律寫成工具與程式認得的**英文正式名稱**（例如 `Noto Serif TC`、`Chiron Hei HK`、`Plus Jakarta Sans`）。若選用 B 區以 emfont 載入的字型，請在 `fontFamily` 中**同時寫入 emfont ID 與本機字型名稱**（例如 `'jfOpenHuninn', 'jf-openhuninn-2.1'`）。

### 規則 2：在 `DESIGN.md` 的 `## Typography` 加上「轉網頁自動載入 CDN」指令

在 `DESIGN.md` 中，除了上方 YAML 定義 `fontFamily`，請務必在下方 `## Typography` 章節寫清楚「轉網頁時要自動從網路下載字型」：

#### 寫法 A：使用 Google Fonts 字型（最推薦，4 大設計工具皆支援）

```markdown
---
typography:
  headline:
    fontFamily: "'Playfair Display', 'Noto Serif TC', serif"
  body:
    fontFamily: "'Plus Jakarta Sans', 'Noto Sans TC', sans-serif"
---

## Typography
- **設計階段**：Figma / pen.dev / Stitch 請直接套用上述英文正式字型名稱。
- **轉成網頁階段（重要）**：生成 HTML 或 React 網頁時，**必須在 `<head>` 自動加入 Google Fonts 的 `<link>`** 載入 `Playfair Display`、`Plus Jakarta Sans`、`Noto Serif TC` 與 `Noto Sans TC`；不可只寫 CSS `font-family` 而漏掉 `<link>`。
```

#### 寫法 B：使用 B 區「以 emfont 載入的台灣開源字型」（統一透過 emfont CDN）

因為 B 區字型不在 Google Fonts 上，請在 `DESIGN.md` 的 `## Typography` 明確貼上該字型的 **emfont 載入語法**：

```markdown
---
typography:
  headline:
    fontFamily: "'DM Sans', 'jfOpenHuninn', 'jf-openhuninn-2.1', 'Noto Sans TC', sans-serif"
---

## Typography
- **設計階段**：請先將「jf open 粉圓」放進 FontBase 啟用，讓 Figma / pen.dev 使用本機字型名稱 `jf-openhuninn-2.1`。
- **轉成網頁階段（重要）**：生成網頁 CSS 時，必須在樣式表最上方加入 emfont CDN 下載語法，不可只寫 `font-family`：
  @import url("https://font.emtech.cc/css/jfOpenHuninn");
```

> [!NOTE]
> **白話原理：網頁到底怎麼「下載」字型？**
> 1. **向雲端點外送（`<head>` 裡的 Google Fonts `<link>` 或 CSS 的 emfont `@import`）**：訪客打開你的網址時，瀏覽器會在背景向 Google 或 emfont 伺服器下載所需的字型分塊（只存在瀏覽器暫存中，訪客電腦不用安裝）。
> 2. **把字體擺上桌（CSS 的 `font-family`）**：把下載好的字型套用到標題或內文上。
> **兩步缺一不可**：只寫 CSS 沒寫 `<link>` 或 `@import`，網頁就會退回系統預設新細明體。

---

## 二、拒絕廉價 Emoji：改用 Google Material Symbols 向量圖示

AI 寫網頁時很喜歡在按鈕或導覽列放 Emoji（例如 🔍 搜尋、📅 預約、⚙️ 設定、🛒 購物車），但 Emoji 在 Windows、macOS 與手機上長相不同，會瞬間拉低網站質感。

在專業網頁設計中，統一請 AI 使用免費、可直接透過 `<link>` 載入的 **Google Material Symbols（Outlined）**：

```html
<!-- 1. 在 HTML <head> 引入 Google Material Symbols -->
<link
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
  rel="stylesheet"
/>

<!-- 2. 在按鈕或導覽列使用圖示名稱 -->
<span class="material-symbols-outlined">calendar_month</span>
```

搭配一小段對齊 CSS，圖示就能完美與中文字並排置中；需要「已收藏 / 已選中」實心狀態時，只要將 `'FILL'` 設為 `1`：

```css
.material-symbols-outlined {
  font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  font-size: 20px;
  vertical-align: middle;
  line-height: 1;
}
```

---

## 三、一勞永逸：用 `AGENTS.md` 讓 AI 全自動執行

當你使用 **Antigravity**（或 Claude Code、Cursor）開啟專案資料夾時，AI 會自動讀取專案根目錄的 **`AGENTS.md`**。

只要把下面這份 `AGENTS.md` 放進專案資料夾，以後你請 AI「建立 `DESIGN.md`」、「操作 Figma / pen.dev 設計」或「轉成網頁」時，就**不用每次重新叮嚀 emfont 網址或圖示規範**，它會自動照著做：

> [!TIP]
> **`AGENTS.md` 與 `DESIGN.md` 的分工**：
> - **`AGENTS.md`（全域工作守則）**：規定 AI 工具的執行紀律（可選用哪些繁中字型、A 區走 Google Fonts、B 區走 emfont CDN、必用 Google Material Symbols 取代 Emoji）。
> - **`DESIGN.md`（單一專案設計書）**：記錄這一個專案最後選定的風格、主色、圓角與中英字型組合。

### 📋 可直接複製的 `AGENTS.md` 範本（存成專案根目錄的 `AGENTS.md`）

````markdown
# AGENTS.md — Antigravity 繁體中文設計規範與網頁載入守則

本專案使用 Antigravity 進行「撰寫 `DESIGN.md` → AI 設計畫布（Figma / pen.dev / Stitch / Claude Design）→ 轉為網頁或桌面應用」流程。**執行任何任務時，必須嚴格遵守以下字型與圖示規範：**

---

## 1. 生成或修改 `DESIGN.md` 時的格式（Google Stitch 規格）與字型規範

當使用者請你建立或更新 `DESIGN.md` 時：

### A. 必須嚴格遵守 Google Stitch 官方雙層格式
1. **最上方必須有 `---` YAML front matter**（不可省略），第一層固定使用：`version: alpha`、`name`、`description`、`colors`、`typography`、`rounded`（不可改名為 `borderRadius`）、`spacing`、`components`。
2. **Token 引用語法**：`components` 中引用色彩、字型、圓角時，必須使用 `"{群組.名稱}"`（例如 `backgroundColor: "{colors.primary}"`、`rounded: "{rounded.md}"`）。
3. **下方 Markdown 章節必須照官方英文 `##` 標題與順序**（不需全部都寫，但寫了就不可改名或調換順序）：
   `Overview` → `Colors` → `Typography` → `Layout` → `Elevation & Depth` → `Shapes` → `Motion & Micro-interaction` → `Voice & Content Strategy` → `Components` → `Do's and Don'ts`（可於文末附 `Changelog`）。

### B. 必須從以下「本機已安裝且支援網頁 CDN」的字型庫中挑選搭配
1. **繁體中文字型（A 區：Google Fonts 原生支援，最穩定首選）**：
   - `Noto Sans TC`（思源黑體：現代 SaaS、便當盒、極簡、公共服務、全站內文）
   - `Noto Serif TC`（思源宋體：編輯雜誌、暗黑奢華、老宅、茶飲、文化大標）
   - `Chiron Hei HK`（昭源黑體：極簡、瑞士格線、質感電商、現代官網）
   - `Chiron Sung HK`（昭源宋體：編輯雜誌、策展、深度報導、精品標題）
   - `Zen Maru Gothic`（禪丸圓體：柔和療癒、甜點、親子、寵物，需搭 `Noto Sans TC` 後備）
   - `LXGW WenKai TC`（霞鶩文楷 TC：文青、獨立書店、茶香氛、引言標語）
   - `DotGothic16`（點陣體：新粗野主義、獨立遊戲裝飾標題，需搭 `Noto Sans TC` 後備）
2. **繁體中文字型（B 區：以 emfont 載入的台灣開源特色字型，本機已安裝、網頁統一使用 emfont CDN）**：
   - **重要原則**：嚴禁拿 FontBase `Details` 查到的本機名稱（如 `ChenYuluoyan 2.0 Thin`）去拼湊 emfont 網址！emfont `@import` 與網頁 `font-family` 第一順位必須嚴格使用下方 **emfont ID**（注意大小寫與支援字重）：
   - `jfOpenHuninn`（本機名 `jf-openhuninn-2.1`｜字重 `400`｜jf open 粉圓：柔和療癒、美食飲品、親子品牌）
   - `GenRyuMinTW`（本機名 `GenRyuMin2 TW`｜字重 `200–900`｜源流明體：編輯雜誌、老宅品牌大標題）
   - `GenYoGothicTW`（本機名 `GenYoGothic2 TW`｜字重 `200–900`｜源樣黑體：文化品牌、展覽活動）
   - `Cubic11`（本機名 `Cubic 11`｜字重 `400`｜俐方體 11 號：復古科技、遊戲專題、新粗野主義）
   - `ChenYuLuoYan`（本機名 `ChenYuluoyan 2.0` / `ChenYuluoyan 2.0 Thin`｜**僅支援字重 `100`，網頁套用時須設 `font-weight: 100`**｜辰宇落雁體：主視覺單句感性標語點綴，不可用於長篇內文）
3. **英文字型（Google Fonts，負責英文與數字顯示）**：
   - 無襯線：`Inter`、`Plus Jakarta Sans`、`DM Sans`、`Manrope`
   - 幾何大標：`Space Grotesk`、`Outfit`、`Syne`
   - 優雅襯線：`Playfair Display`、`Cormorant Garamond`、`Newsreader`、`Instrument Serif`
   - 等寬數字：`JetBrains Mono`、`Space Mono`、`IBM Plex Mono`

### C. `DESIGN.md` 字型寫法與必寫規則
1. **中英混排順序**：所有 `fontFamily` 必須「**英文字型在前、繁體中文字型在後**」（例如 `'Playfair Display', 'Noto Serif TC', serif`），且一律使用上述**英文正式字型名稱**；若選用 B 區字型，請同時寫上 **emfont ID 與本機字型名**（例如 `'DM Sans', 'jfOpenHuninn', 'jf-openhuninn-2.1', 'Noto Sans TC', sans-serif`）。
2. **必須寫出網頁載入方式**：在 `DESIGN.md` 的 `## Typography` 章節，**必須明確列出該專案選用字型的「網頁下載方式」**：
   - 若選用 **A 區（Google Fonts）**：寫明轉網頁時必須於 HTML `<head>` 自動加入對應的 Google Fonts `<link>`。
   - 若選用 **B 區（以 emfont 載入的台灣開源字型）**：寫明轉網頁時必須統一於 CSS 最上方加入 emfont CDN `@import url("https://font.emtech.cc/css/<emfont字型ID>");`，不可只寫 `font-family` 而沒有網路載入語法。

---

## 2. 設計畫布階段（Figma × MCP / pen.dev / Stitch / Claude Design）
- **Figma × MCP / pen.dev**：直接使用 `DESIGN.md` 指定的英文正式字型名稱（上述 12 款繁中字型與英文字型皆已安裝於本機電腦；B 區請對應「本機名」）。
- **Google Stitch**：僅支援 A 區 Google Fonts，若需導入 Stitch，請優先選用 A 區字型。
- **Claude Design**：本質為即時網頁，請直接在產出程式碼的 `<head>` 或 `<style>` 引入對應字型的 Google Fonts `<link>` 或 emfont CDN。

---

## 3. 網頁端（HTML / Tailwind / React）強制規範

### A. 必須在 `<head>` 引入 Google Fonts 與 Google Icons（Material Symbols）
生成任何 HTML 頁面時，**必須依照 `DESIGN.md` 指定的字型**，在 `<head>` 自動加入對應的 Google Fonts `<link>`（以下示範載入常用組合）與 Google Material Symbols 圖示庫：

```html
<!-- Google Fonts：依 DESIGN.md 實際指定的字型動態調整 family 參數 -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Chiron+Hei+HK:wght@400..700&family=Chiron+Sung+HK:wght@500..700&family=JetBrains+Mono:wght@400;500;600;700&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@500;600;700&family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>

<!-- Google Icons：Material Symbols Outlined（可變圖示字型） -->
<link
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
  rel="stylesheet"
/>
```

若 `DESIGN.md` 選用了 **B 區（以 emfont 載入的台灣開源字型）**，必須統一透過 **emfont CDN** 在 `<style>` 或全域 CSS 最上方加入 `@import`（以下示範載入 `jfOpenHuninn`）：
```css
/* 統一透過 emfont 動態子集化 CDN 載入指定字型 */
@import url("https://font.emtech.cc/css/jfOpenHuninn");
```

### B. 圖示使用規定（禁止用 Emoji 充當 UI 圖示）
- 導覽列、按鈕、搜尋框、關閉按鈕、狀態標籤**一律使用 Google Material Symbols**，禁止使用 Emoji（如 🔍、📅、⚙️、🛒）當作正式介面圖示。
- 標準 HTML 寫法與對齊 CSS：
  ```html
  <span class="material-symbols-outlined">calendar_month</span>
  ```
  ```css
  .material-symbols-outlined {
    font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
    font-size: 20px;
    vertical-align: middle;
    line-height: 1;
  }
  ```
- 若需切換為「已收藏 / 已選中」實心狀態，將 `'FILL'` 設為 `1`。

### C. 中英混排字體套用規則
- 英文字型永遠寫在繁體中文字型前面，讓英數字與中文各自呈現最佳外觀。
- 價格、電量、倒數時間數字：`font-family: 'JetBrains Mono', monospace; font-variant-numeric: tabular-nums;`

---

## 4. 桌面應用程式端（PyQt6）強制規範

- **字體優先順序**：在全局 QSS 中一律設定 `font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;`（確保已安裝本機字型時能優先啟用，跨 Windows/macOS 維持一致）。
- **圖示處理**：PyQt6 離線桌面視窗無法直接使用網頁 CSS `<link>`，請使用 `QIcon` 載入標準的 **Google Material Symbols SVG**（或以內嵌精簡 SVG 字串透過 `QSvgRenderer` / `QPainter` 繪製向量圖示），禁止使用會因作業系統不同而變形的 Emoji 當作按鈕圖示。
````

---

## 自我檢核

- [ ] 我知道在 `DESIGN.md` 裡必須同時寫 `fontFamily` 與網頁載入方式（Google Fonts `<link>` 或 emfont `@import`）。
- [ ] 我知道如何用 Google Material Symbols 取代 Emoji 圖示。
- [ ] 我已把 `AGENTS.md` 範本複製到專案根目錄，讓 AI 工具自動遵守上述規範。

---

[⬅️ 回第七章｜在 Antigravity 完成網頁](./07_Antigravity網頁實作.md) ｜ [🏠 回章節目錄](./README.md)
