# ③ 現代 SaaS 風（Modern SaaS）

> **一句話：乾淨、專業、高信任度，讓訪客三秒看懂產品能幫他解決什麼問題。**

![現代 SaaS 風示意：淺灰白底、藍色主按鈕、置中大標、三張附圖示的功能卡片](../images/style-03-saas.svg)

| 項目 | 規格特徵 |
| :--- | :--- |
| **象限位置** | 理性 × 熱鬧（強調功能、效率與行動轉換） |
| **最適合** | AI 工具、軟體服務、雲端工具、效率型 App 官網 |
| **不適合** | 手作職人、生活餐飲等需要情感與溫度的品牌 |
| **核心配色** | 淺灰白 `#F8FAFC` ＋ 深藍黑字 `#0F172A` ＋ 品牌信任藍 `#2563EB` |
| **字型搭配** | 幾何無襯線字（`Plus Jakarta Sans` ＋ `Noto Sans TC`），標題加粗（700） |
| **形狀與陰影** | 中等圓角（8–12px）；`1px` 淡邊框 `#E2E8F0` ＋ 非常輕柔的陰影 |

---

## 📄 專屬 `PRD.md` 範例（秒讀 ReadSnap）

<details>
<summary>點此展開複製 PRD.md：秒讀 ReadSnap（AI 讀書摘要與知識卡片工具）</summary>

```markdown
# PRD：秒讀 ReadSnap — AI 讀書摘要與知識卡片工具

## 1. 網站簡介
- **品牌名稱**：秒讀 ReadSnap
- **專案定位**：幫助學習者把 PDF、長文章一鍵轉成結構化重點與複習卡片的網頁工具
- **目標對象**：大學生、研究生、需要快速消化專業資料的知識工作者
- **核心轉換目標**：點擊「免費開始使用」體驗建立第一份筆記

## 2. 頁面區塊與文案內容

### ① 導覽列（Header）
- 左側品牌名稱：秒讀 ReadSnap
- 右側導覽連結：核心功能、方案價格、常見問題
- 右側按鈕：免費開始使用

### ② 主視覺區（Hero）
- 產品更新徽章：v2.4 支援繁體中文 PDF 精準摘要
- 主標語：30 秒讀懂長文章，自動整理成你的知識卡片
- 副標語：貼上網頁連結或上傳論文 PDF，AI 幫你抽出核心觀點、重點金句與複習測驗題，不再看了就忘。
- 主要按鈕：免費開始使用
- 次要按鈕：查看示範卡片

### ③ 三大核心功能（3 張附圖示卡片）
1. **長文秒速拆解**：支援網頁、PDF 與逐字稿，自動產出三層重點大綱
2. **一鍵轉成閃卡**：依照記憶曲線排程，每天花 5 分鐘複習重要概念
3. **跨資料夾關聯**：自動標記相關筆記與出處頁碼，寫報告找引用不費力

### ④ 方案資訊與頁尾（Footer）
- 免費方案：每月 20 篇摘要與無限張個人閃卡
- 客服信箱：support@readsnap.example
- 版權宣告：© 2026 秒讀 ReadSnap
```

</details>

---

## 🤖 產生 `DESIGN.md` 的兩種方法

你可以搭配**自己的 `PRD.md`（或任何網站內容）**，也可以選用上方練習範例，或完全不附內容先產出這個風格的通用標準版：

### 方法一：使用 `/design_md` Skill（推薦）

已安裝〈[02. 建立專屬的 /design_md Skill 技能](../02_建立design_md專屬Skill技能.md)〉後，Skill 會自動把關 Google 官方雙層格式與審核清單，直接下這段指令即可：

```text
/design_md 請套用「現代 SaaS 風（Modern SaaS）」產出標準 DESIGN.md（若我有附上自己的 PRD.md 或網站內容，請依該內容設定設計系統名稱與語氣；若未附內容，請先產出通用標準版）。

設計關鍵字與規則：
- 核心關鍵字：現代 SaaS（Linear / Stripe 質感）、淺灰白底（#F8FAFC）、深藍黑文字（#0F172A）、信任藍主按鈕（#2563EB）、置中大標搭配產品更新徽章、1px 細邊框搭配極淡陰影、中等圓角（8-12px）、功能卡片附單色線條圖示
- 繁體中文字型：標題使用 Plus Jakarta Sans ＋ Noto Sans TC（700），內文使用 Inter ＋ Noto Sans TC（400）（附 Google Fonts CDN）
- 避坑規則：嚴禁紫藍漸層背景、嚴禁霓虹發光按鈕（glow）、不要過度誇張的立體陰影
```

### 方法二：沒有使用 Skill（純對話／未安裝技能）

如果目前在一般網頁聊天視窗、尚未安裝 `/design_md` Skill，請連同下方格式要求一起貼給 AI（建議一併附上 [DESIGN_template.md](../DESIGN_template.md) 讓 AI 照抄結構）：

```text
請依據我提供的 PRD.md 或網站內容（若未提供請先產出通用標準版），產出一份現代 SaaS 風（Modern SaaS）的 DESIGN.md
（嚴格遵守 Google 官方雙層格式：上方 --- YAML Token ＋ 下方 10 個標準英文 Markdown 章節）。

設計關鍵字與規則：
- 核心關鍵字：現代 SaaS（Linear / Stripe 質感）、淺灰白底（#F8FAFC）、深藍黑文字（#0F172A）、信任藍主按鈕（#2563EB）、置中大標搭配產品更新徽章、1px 細邊框搭配極淡陰影、中等圓角（8-12px）、功能卡片附單色線條圖示
- 繁體中文字型：標題使用 Plus Jakarta Sans ＋ Noto Sans TC（700），內文使用 Inter ＋ Noto Sans TC（400）（附 Google Fonts CDN）
- 避坑規則：嚴禁紫藍漸層背景、嚴禁霓虹發光按鈕（glow）、不要過度誇張的立體陰影
```

<details>
<summary>⚠️ 沒有用 Skill 時，怕 AI 寫錯 Google Stitch 格式？點此展開 AGENTS.md 格式守則</summary>

很多 AI 直接吃上方 Prompt 時，容易漏掉頂部的 `---` YAML front matter，或把欄位亂改名成 `palette`、`borderRadius`，導致 Google Stitch 讀不懂。

建議先在專案根目錄的 **`AGENTS.md`** 加入以下規則：

```markdown
## 生成或修改 DESIGN.md 的 Google Stitch 格式強制規範

1. **最上方必須有 `---` YAML front matter**，第一層固定使用：`version: alpha`、`name`、`description`、`colors`、`typography`、`rounded`（不可改名為 `borderRadius`）、`spacing`、`components`（元件內用 `"{群組.名稱}"` 引用上方 Token）。
2. **下方 Markdown 章節必須使用官方英文 `##` 標題與順序**：`Overview` → `Colors` → `Typography` → `Layout` → `Elevation & Depth` → `Shapes` → `Motion & Micro-interaction` → `Voice & Content Strategy` → `Components` → `Do's and Don'ts`。
3. 陰影、漸層、紋理、微傾斜等純 CSS 視覺細節請寫在 `## Components` 或 `## Elevation & Depth` 文字說明中，不要自創 YAML 欄位。
```

</details>

### 🔑 這個 Prompt 的關鍵字教學：為什麼這樣寫？

| 關鍵字 | AI 讀到它會做什麼 | 不寫會出現什麼問題 |
| :--- | :--- | :--- |
| **現代 SaaS（Linear / Stripe 質感）** | 採用高資訊清晰度、克制留白的版面比例 | 只寫「科技感」，AI 會做成滿滿發光線條的過時頁面 |
| **嚴禁紫藍漸層、嚴禁發光按鈕** | 強制擋掉 AI 最常出現的廉價「AI 公版味」 | AI 遇到軟體主題幾乎 90% 會自動塞紫藍漸層 |
| **淺灰白底＋1px 細邊框** | 讓白色卡片在 `#F8FAFC` 背景上自然浮現 | 比單純全白背景更有層次，卻又不會顯得髒亂 |
| **置中大標搭配更新徽章** | 做出經典的 SaaS Hero（小膠囊標籤＋大標題＋雙按鈕） | 訪客進站第一眼就能抓到重點行動（CTA） |
| **功能卡片附單色線條圖示** | 統一使用 Lucide / Material 等乾淨線條圖示 | 避免 AI 用五顏六色的 Emoji（🚀🔥💡）取代圖示 |

---

[⬅️ 返回 03. 常用設計風格圖鑑](../03_常用設計風格圖鑑.md)
