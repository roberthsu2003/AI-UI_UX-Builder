# ⑦ 玻璃擬態（Glassmorphism）

> **一句話：像一片漂浮的毛玻璃，半透明卡片透出背後流動的彩色光暈。**

![玻璃擬態示意：深色背景上有彩色光暈，半透明卡片透出模糊的背景顏色](../images/style-07-glassmorphism.svg)

| 項目 | 規格特徵 |
| :--- | :--- |
| **象限位置** | 理性 × 熱鬧（科技未來感、空間層次感） |
| **最適合** | 音樂／聲音 App、空間運算介面、AI 工具的局部浮動面板 |
| **不適合** | 需要大量長文閱讀的頁面，或白底官網（透不出光暈效果） |
| **核心配色** | 深靛夜底 `#0B0F19` ＋ 藍紫光暈球 `#6366F1` / `#06B6D4` ＋ 半透明白卡片 `rgba(255,255,255,0.1)` |
| **字型搭配** | 乾淨無襯線字（`Plus Jakarta Sans` ＋ `Noto Sans TC`），純白 `#FFFFFF` 與淺灰 `#CBD5E1` 高對比文字 |
| **形狀與材質** | 中大圓角（16–20px）；`1px solid rgba(255,255,255,0.2)` 玻璃邊緣高光 ＋ `backdrop-filter: blur(16px)` |

---

## 📄 專屬 `PRD.md` 範例（Aether 聲境）

<details>
<summary>點此展開複製 PRD.md：Aether 聲境（AI 空間音訊與專注環境音 App）</summary>

```markdown
# PRD：Aether 聲境 — AI 空間音訊與深度專注環境音平台

## 1. 網站簡介
- **品牌名稱**：Aether 聲境
- **專案定位**：依據時間、天氣與使用者專注狀態，即時混音自然聲景的數位音訊應用
- **目標對象**：遠距工作者、設計師、容易受外界噪音干擾的深度閱讀者
- **核心轉換目標**：點擊「開啟線上試聽播放器」立即體驗混音

## 2. 頁面區塊與文案內容

### ① 浮動玻璃導覽列（Header）
- 左側品牌名稱：AETHER 聲境
- 右側導覽連結：聲景圖書館、空間音訊、訂閱方案
- 右側按鈕：開啟播放器

### ② 主視覺區（Hero）
- 狀態指示標籤：LIVE · 台北雨夜聲景生成中
- 主標語：戴上耳機，走進一座不被打擾的聲音空間
- 副標語：結合 3D 雙耳空間音訊與環境白噪音，幫你在 3 分鐘內進入心流狀態。
- 主要按鈕：開啟線上試聽播放器
- 次要按鈕：探索 24 種聲景

### ③ 三大聲景模式卡片（3 張半透明玻璃卡片）
1. **午夜森林雨聲**｜10 Hz α 波混音｜雨滴落葉與遠處雷鳴，適合夜間寫作
2. **老宅木屋壁爐**｜溫暖白噪音｜柴火劈啪聲與窗外微風，降低焦慮感
3. **深海無重力空間**｜低頻環境共振｜過濾人聲干擾，適合寫程式與思考

### ④ 頁尾（Footer）
- 支援平台：Web、macOS、iOS 跨裝置同步
- 版權宣告：© 2026 Aether Sound Lab
```

</details>

---

## 🤖 產生 `DESIGN.md` 的兩種方法

你可以搭配**自己的 `PRD.md`（或任何網站內容）**，也可以選用上方練習範例，或完全不附內容先產出這個風格的通用標準版：

### 方法一：使用 `/design_md` Skill（推薦）

已安裝〈[02. 建立專屬的 /design_md Skill 技能](../02_建立design_md專屬Skill技能.md)〉後，Skill 會自動把關 Google 官方雙層格式與審核清單，直接下這段指令即可：

```text
/design_md 請套用「玻璃擬態（Glassmorphism）」產出標準 DESIGN.md（若我有附上自己的 PRD.md 或網站內容，請依該內容設定設計系統名稱與語氣；若未附內容，請先產出通用標準版）。

設計關鍵字與規則：
- 核心關鍵字：玻璃擬態（macOS / visionOS 毛玻璃質感）、深靛夜背景（#0B0F19）搭配 2-3 顆柔和模糊的青藍與靛紫光暈背景球、半透明白色卡片（rgba(255,255,255,0.08)）、backdrop-filter: blur(16px)、1px 半透明白色高光邊框（rgba(255,255,255,0.2)）、大圓角（16-20px）、純白與淺灰高對比文字（確保 WCAG AA 可讀性）
- 繁體中文字型：標題使用 Plus Jakarta Sans ＋ Noto Sans TC（700），內文使用 Inter ＋ Noto Sans TC（400）（附 Google Fonts CDN）
- 避坑規則：玻璃材質只用在導覽列、卡片與浮動面板（不要整頁文字都浮在複雜圖片上）、不可使用灰色暗沉文字導致看不清楚
```

### 方法二：沒有使用 Skill（純對話／未安裝技能）

如果目前在一般網頁聊天視窗、尚未安裝 `/design_md` Skill，請連同下方格式要求一起貼給 AI（建議一併附上 [DESIGN_template.md](../DESIGN_template.md) 讓 AI 照抄結構）：

```text
請依據我提供的 PRD.md 或網站內容（若未提供請先產出通用標準版），產出一份玻璃擬態（Glassmorphism）的 DESIGN.md
（嚴格遵守 Google 官方雙層格式：上方 --- YAML Token ＋ 下方 10 個標準英文 Markdown 章節）。

設計關鍵字與規則：
- 核心關鍵字：玻璃擬態（macOS / visionOS 毛玻璃質感）、深靛夜背景（#0B0F19）搭配 2-3 顆柔和模糊的青藍與靛紫光暈背景球、半透明白色卡片（rgba(255,255,255,0.08)）、backdrop-filter: blur(16px)、1px 半透明白色高光邊框（rgba(255,255,255,0.2)）、大圓角（16-20px）、純白與淺灰高對比文字（確保 WCAG AA 可讀性）
- 繁體中文字型：標題使用 Plus Jakarta Sans ＋ Noto Sans TC（700），內文使用 Inter ＋ Noto Sans TC（400）（附 Google Fonts CDN）
- 避坑規則：玻璃材質只用在導覽列、卡片與浮動面板（不要整頁文字都浮在複雜圖片上）、不可使用灰色暗沉文字導致看不清楚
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
| **背景柔和模糊光暈球** | 在卡片後方畫出幾個漸層色光球，讓玻璃透出顏色 | 如果背景只是純色一片，毛玻璃會完全看不出效果 |
| **backdrop-filter: blur(16px)** | 真正讓背後光暈產生「霧面毛玻璃」散射質感 | 只用半透明顏色沒有 blur，看起來只是髒髒的半透明灰塊 |
| **1px 半透明白色高光邊框** | 模擬真實玻璃邊緣的反光厚度 | 缺少邊框高光，半透明卡片會直接融進深色背景裡 |
| **純白與淺灰高對比文字** | 保證字體在半透明背景上依然清晰好讀 | 玻璃擬態最常失敗的地方就是文字對比不足 |
| **只用在導覽列與卡片** | 克制使用玻璃層，維持畫面乾淨秩序 | 濫用多重玻璃疊玻璃會讓畫面變得混亂且效能差 |

---

[⬅️ 返回 03. 常用設計風格圖鑑](../03_常用設計風格圖鑑.md)
