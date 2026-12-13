# ⑭ Y2K 千禧潮流風（Y2K / Acid Cyber）

> **一句話：鉻銀金屬光澤、螢光酸綠撞電光粉與千禧像素視窗，致敬 2000 年代大膽前衛的街頭數位美學。**

![Y2K 千禧潮流風示意：深紫黑網格底、鉻銀視窗邊框、螢光酸綠與電光粉、斜角貼紙](../images/style-14-y2k-cyber.svg)

| 項目 | 規格特徵 |
| :--- | :--- |
| **象限位置** | 感性 × 熱鬧（狂野前衛、次文化潮流、極強社群擴散力） |
| **最適合** | 街頭服飾潮牌、電競比賽、地下音樂／電音派對、年輕世代快閃企劃 |
| **不適合** | 長輩服務、醫院診所、傳統企業 B2B 官網 |
| **核心配色** | 賽博深紫黑 `#0B0719` ＋ 螢光酸綠 `#CCFF00` ＋ 電光粉 `#FF00AA` ＋ 鉻銀金屬漸層 `#E2E8F0`→`#94A3B8` |
| **字型搭配** | 寬體未來感英文（`Syne` / `Space Grotesk`）＋ 粗黑中文（`Noto Sans TC` 900）＋ 像素或等寬英文點綴 |
| **形狀與細節** | 銳利直角或斜切角；千禧復古視窗標題列（含右上角方塊按鈕）；透視雷射網格線；斜貼紙徽章與跑馬燈文字 |

---

## 📄 專屬 `PRD.md` 範例（CYBER-TPE 2000）

<details>
<summary>點此展開複製 PRD.md：CYBER-TPE 2000（西門町千禧滑板與街頭電音派對）</summary>

```markdown
# PRD：CYBER-TPE 2000 — 西門町千禧復古滑板與街頭電音派對

## 1. 網站簡介
- **活動名稱**：CYBER-TPE 2000
- **專案定位**：集結街頭滑板挑戰賽、Y2K 二手古著市集與地下 DJ 派對的一日街頭文化節
- **目標對象**：16–28 歲喜愛街頭穿搭、滑板文化、Y2K 美學與電音派對的 Z 世代
- **核心轉換目標**：點擊「ENTER PARTY >>」搶購限量入場手環

## 2. 頁面區塊與文案內容

### ① 千禧視窗導覽列（Retro OS Window Bar）
- 視窗檔名：`CYBER_TPE_2000.EXE`
- 右側連結：`LINEUP`、`SKATE_JAM`、`POP-UP`
- 右上裝飾：最小化／關閉復古方塊按鈕

### ② 主視覺區（Hero）
- 斜角貼紙標籤：`LIMITED EDITION // 2000`
- 主標語：重返 2000 年夏夜的西門街頭
- 副標語：霓虹滑板坡道 × 6 組電音 DJ × 30 攤千禧古著與貼紙藝術家快閃，一晚限定。
- 主要按鈕：`ENTER PARTY >>`
- 次要按鈕：`VIEW TIMETABLE`

### ③ 三大現場企劃（3 張高對比邊框卡片）
1. **`01 // 霓虹街頭滑板賽`**｜現場搭設透明壓克力道具與螢光斜坡，報名即贈限定貼紙組
2. **`02 // 千禧古著與飾品市集`**｜重金屬銀飾、CCD 相機、復古運動外套挖寶專區
3. **`03 // 地下碎拍 DJ 舞台`**｜20:00 準時開炸，Bass 與 Hyperpop 不間斷放送

### ④ 頁尾跑馬燈與資訊（Footer）
- 活動時間地點：`2026.07.18 (SAT) 15:00–23:00 @ 西門町電影公園`
- 版權宣告：`© 2026 CYBER-TPE CREW`
```

</details>

---

## 🤖 產生 `DESIGN.md` 的兩種方法

你可以搭配**自己的 `PRD.md`（或任何網站內容）**，也可以選用上方練習範例，或完全不附內容先產出這個風格的通用標準版：

### 方法一：使用 `/design_md` Skill（推薦）

已安裝〈[02. 建立專屬的 /design_md Skill 技能](../02_建立design_md專屬Skill技能.md)〉後，Skill 會自動把關 Google 官方雙層格式與審核清單，直接下這段指令即可：

```text
/design_md 請套用「Y2K 千禧潮流風（Y2K / Acid Cyber）」產出標準 DESIGN.md（若我有附上自己的 PRD.md 或網站內容，請依該內容設定設計系統名稱與語氣；若未附內容，請先產出通用標準版）。

設計關鍵字與規則：
- 核心關鍵字：Y2K 千禧未來風（Acid Graphics / Retro OS 美學）、深紫黑背景（#0B0719）搭配透視紫色網格背景線、螢光酸綠（#CCFF00）與電光粉（#FF00AA）高反差撞色、鉻銀金屬漸層（Chrome Silver）復古視窗標題列、直角邊框（0px）、斜角貼紙標籤（rotate）與水平捲動跑馬燈（Marquee）文字條
- 繁體中文字型：英文大標使用 Syne，中文使用 Noto Sans TC（900），系統介面文字使用 Space Mono（附 Google Fonts CDN）
- 避坑規則：不要保守的企業藍白灰、不要大圓角可愛卡片、深色底上的文字必須用亮白或螢光綠維持高可讀性、跑馬燈要支援 prefers-reduced-motion（使用者關閉動畫時改為靜態文字）
```

### 方法二：沒有使用 Skill（純對話／未安裝技能）

如果目前在一般網頁聊天視窗、尚未安裝 `/design_md` Skill，請連同下方格式要求一起貼給 AI（建議一併附上 [DESIGN_template.md](../DESIGN_template.md) 讓 AI 照抄結構）：

```text
請依據我提供的 PRD.md 或網站內容（若未提供請先產出通用標準版），產出一份 Y2K 千禧潮流風（Y2K / Acid Cyber）的 DESIGN.md
（嚴格遵守 Google 官方雙層格式：上方 --- YAML Token ＋ 下方 10 個標準英文 Markdown 章節）。

設計關鍵字與規則：
- 核心關鍵字：Y2K 千禧未來風（Acid Graphics / Retro OS 美學）、深紫黑背景（#0B0719）搭配透視紫色網格背景線、螢光酸綠（#CCFF00）與電光粉（#FF00AA）高反差撞色、鉻銀金屬漸層（Chrome Silver）復古視窗標題列、直角邊框（0px）、斜角貼紙標籤（rotate）與水平捲動跑馬燈（Marquee）文字條
- 繁體中文字型：英文大標使用 Syne，中文使用 Noto Sans TC（900），系統介面文字使用 Space Mono（附 Google Fonts CDN）
- 避坑規則：不要保守的企業藍白灰、不要大圓角可愛卡片、深色底上的文字必須用亮白或螢光綠維持高可讀性、跑馬燈要支援 prefers-reduced-motion（使用者關閉動畫時改為靜態文字）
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
| **Acid Graphics（酸性設計）＋ 螢光酸綠** | 精準抓到 `#CCFF00` 與電光粉這種 Z 世代街頭色系 | 只寫「未來感」，AI 會做成冷冰冰的科幻電影藍色 |
| **Retro OS 復古視窗標題列** | 畫出像 Windows 98 / 2000 的銀灰色標題欄與方塊鈕 | 立刻帶來極具辨識度的千禧年數位懷舊趣味 |
| **透視紫色網格＋跑馬燈（Marquee）** | 在背景加上 3D 地平線網格與動態跑馬燈字條 | 讓靜態網頁一秒具備地下派對海報的律動感 |
| **斜角貼紙標籤（rotate）** | 讓「LIMITED」標籤歪斜貼在角落 | 打破水平垂直工整結構，製造街頭叛逆感 |
| **Syne 寬體英文 ＋ Space Mono** | 英文顯得前衛扁寬、介面文字像系統檔案 | 是 Y2K 平面海報最經典的字體語彙 |

---

[⬅️ 返回 03. 常用設計風格圖鑑](../03_常用設計風格圖鑑.md)
