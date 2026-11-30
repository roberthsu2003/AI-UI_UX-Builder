# 02. 繁體中文與英文字型推薦與 emfont 載入

> 挑網頁字型有四個標準：**「免費開源、可商用、CDN 載入快、繁體字不會缺字」**。這一章幫你整理好 12 款精選繁體中文字型、多款質感英文字型，以及台灣開源字型專用的 **emfont** 載入攻略。

---

## 一、繁體中文網頁字型推薦（12 款免費可商用）

> [!TIP]
> **課前建議準備清單**：如果你會搭配 **Antigravity、Figma 桌面版或 pen.dev** 進行設計，建議把下方 **A 區（7 款）與 B 區（5 款）共 12 款繁體中文字型**都先放進 FontBase 並點亮綠燈啟用，設計畫布與預覽才不會缺字或報錯。

### A. Google Fonts 直接可用（最穩定、4 大工具皆支援）

這 7 款字型不僅建議在 FontBase 啟用，做網頁時也只要一行 `<link>` 就能載入。Google 已幫中文字做好自動分塊（Subsetting），**不會缺字、載入速度最快**：

| 字型名稱 | 風格與特色 | 字重支援 | 適合的網頁風格與主題 |
| :--- | :--- | :--- | :--- |
| **[Noto Sans TC](https://fonts.google.com/noto/specimen/Noto+Sans+TC)**（思源黑體） | 現代標準無襯線字，乾淨清楚、字重最齊全 | 100–900 | 現代 SaaS、便當盒、極簡風、公共服務風、全站內文與按鈕 |
| **[Noto Serif TC](https://fonts.google.com/noto/specimen/Noto+Serif+TC)**（思源宋體） | 典雅人文襯線字，有印刷與文學雜誌感 | 200–900 | 編輯雜誌風、暗黑奢華、老宅咖啡、茶飲、選品店大標題 |
| **[Chiron Hei HK](https://fonts.google.com/specimen/Chiron+Hei+HK)**（昭源黑體） | 基於思源黑體改良的現代繁體黑體，筆畫更俐落有現代感 | 200–900（可變字型） | 極簡風、瑞士格線風、現代品牌官網、質感電商 |
| **[Chiron Sung HK](https://fonts.google.com/specimen/Chiron+Sung+HK)**（昭源宋體） | 現代印刷感宋體／明體，筆畫比標準思源宋體更洗鍊 | 200–900（可變字型） | 編輯雜誌風、文化策展、深度報導、精品標題 |
| **[Zen Maru Gothic](https://fonts.google.com/specimen/Zen+Maru+Gothic)**（禪丸圓體） | 日系圓體，筆畫圓潤溫和（涵蓋繁體常用字） | 300–900 | 柔和療癒風、甜點烘焙、親子、寵物、生活小物 |
| **[LXGW WenKai TC](https://fonts.google.com/specimen/LXGW+WenKai+TC)**（霞鶩文楷 TC） | 融合仿宋與楷書筆觸的硬筆手寫感，繁體支援佳 | 300 / 400 / 700 | 文青品牌、獨立書店、茶香氛、引言／故事區塊標題 |
| **[DotGothic16](https://fonts.google.com/specimen/DotGothic16)**（點陣體） | 復古 16px 像素點陣風格 | 400 | 新粗野主義、獨立遊戲、電音／策展活動頁的裝飾大標或標籤 |

> [!NOTE]
> **圓體與點陣體的使用提醒**：`Zen Maru Gothic` 與 `DotGothic16` 原先以日文漢字為基礎，極少數台灣冷僻繁體字可能會退回黑體，因此建議**用在主標語、卡片標題或搭配 `Noto Sans TC` 作為後備字型**（例如 `'Zen Maru Gothic', 'Noto Sans TC', sans-serif`）。

### B. 台灣在地開源特色字型（FontBase 本機安裝 ＋ 網頁統一用 emfont CDN）

如果覺得思源系列太常見，以下 5 款都是台灣設計師愛用、**完全免費開源可商用**的繁體中文字型。點擊右側連結下載字型檔後，拖進 FontBase 即可在 Figma / pen.dev 使用；轉成網頁時，則統一透過 **emfont** 免費 WebFont CDN 載入：

| 字型名稱 | 本機字型名稱（Figma / pen.dev） | emfont 網頁字型 ID | 風格與適合用途 | 本機字型檔下載 |
| :--- | :--- | :--- | :--- | :--- |
| **jf open 粉圓** | `jf-openhuninn-2.1` | `jfOpenHuninn` | justfont 針對台灣繁體排版調校的圓體，圓潤飽滿不幼稚（柔和療癒、親子、美食飲品） | [⬇️ 下載 .ttf (v2.1)](https://github.com/justfont/open-huninn-font/releases/download/v2.1/jf-openhuninn-2.1.ttf) |
| **源流明體** | `GenRyuMin2 TW` | `GenRyuMinTW` | 筆畫帶有人文抑揚頓挫的復古明體，極具雜誌印刷韻味（編輯雜誌、老宅、文創策展） | [⬇️ 下載台灣版 .otf (.zip)](https://github.com/ButTaiwan/genryu-font/releases/download/v2.100/GenRyuMin2TW-otf.zip) |
| **源樣黑體** | `GenYoGothic2 TW` | `GenYoGothicTW` | 帶有傳統鉛字印刷溫度與現代比例的黑體（文化品牌、展覽活動、特色標題） | [⬇️ 下載台灣版 .otf (.zip)](https://github.com/ButTaiwan/genyog-font/releases/download/v2.100/GenYoGothic2TW-otf.zip) |
| **Cubic 11（俐方體 11 號）** | `Cubic 11` | `Cubic11` | 專為繁體中文設計的 11×11 像素字型，不缺台灣用字（復古科技、遊戲專題、新粗野主義） | [⬇️ 下載 .ttf](https://github.com/ACh-K/Cubic-11/raw/main/fonts/ttf/Cubic_11.ttf) |
| **辰宇落雁體** | `ChenYuluoyan 2.0` / `ChenYuluoyan 2.0 Thin` | `ChenYuLuoYan`（僅字重 `100`） | 自然流暢的台灣開源鋼筆手寫體（主視覺單句感性標語、品牌簽名點綴，不適合長篇內文） | [⬇️ 下載 .ttf (v2.0)](https://github.com/Chenyu-otf/chenyuluoyan_thin/releases/download/v2.0/ChenYuluoyan-2.0-Thin.ttf) |

---

## 二、非 Google Fonts 網頁載入唯一首選：emfont CDN 詳解

一整包中文字型檔通常有 8～20 MB，若直接把 `.ttf` 檔放到網路上，訪客打開網頁會等非常久。因此本課程**所有非 Google Fonts 的中文開源字型，網頁端一律統一使用台灣免費 WebFont 服務 [emfont](https://font.emtech.cc/)**。

emfont 官方提供了兩種載入模式（[CSS 文件](https://font.emtech.cc/docs/css) 與 [JS Setup 文件](https://font.emtech.cc/docs/setup)），實作時請優先選擇**方式 1**：

### 方式 1：純 CSS 載入（最推薦給 AI 寫網頁與 `DESIGN.md`）

用法跟 Google Fonts 一樣直覺，不需要改動 HTML 標籤或寫 JavaScript。emfont 已將字型切成輕量的 `woff2` 分塊，瀏覽器只會下載頁面實際用到文字的區塊：

1. **基本載入（在 CSS 最上方 `@import` 或 HTML `<head>` 用 `<link>`）**：
   ```css
   /* 在全域 CSS 最上方加入（以 jf open 粉圓與俐方體為例） */
   @import url("https://font.emtech.cc/css/jfOpenHuninn");
   @import url("https://font.emtech.cc/css/Cubic11");

   body {
     /* 同時寫入 emfont ID 與本機字型名，兼顧網頁 CDN 與本機預覽 */
     font-family: 'Plus Jakarta Sans', 'jfOpenHuninn', 'jf-openhuninn-2.1', 'Noto Sans TC', sans-serif;
   }
   ```
   若習慣放在 HTML `<head>`，也可以寫成 `<link>`：
   ```html
   <link rel="stylesheet" href="https://font.emtech.cc/css/jfOpenHuninn" />
   ```

2. **三個很實用的網址進階參數**（當網頁字重較多或只想用於標題時，可大幅加速載入）：
   - **只載入指定字重**：例如源流明體只用粗體 `700` → `https://font.emtech.cc/css/GenRyuMinTW/700`（或用 `?weight=400,700` 指定多個字重）。
   - **只下載指定文字（`?words=`）**：如果手寫字體只用於主視覺一句標語，可直接指定文字：
     `https://font.emtech.cc/css/ChenYuLuoYan?words=老宅裡的日常微光`
   - **極致壓縮（`?min=true`）**：搭配 `?words=` 使用，只會回傳僅幾 KB 的超小字型檔，適合 Hero 標題或品牌 Logo。

### 方式 2：JavaScript 動態掃描載入（`emfont.js` 補充說明）

如果你希望由 JS 自動掃描網頁上實際出現的文字並打包下載，也可以在標籤加上 `class="emfont-<字型ID>"` 並執行 `emfont.init()`：

```html
<h1 class="emfont-jfOpenHuninn">老宅裡的日常微光</h1>

<script type="module">
  import "https://font.emtech.cc/emfont.js";
  emfont.init();
</script>
```

> [!NOTE]
> **為什麼我們優先推薦「方式 1（純 CSS）」？**
> 因為 React、Vue 等現代前端框架是動態渲染畫面的，用 `emfont.js` 在畫面更新後必須重新呼叫 `emfont.init()`，也較容易在載入瞬間出現字體閃爍；而**純 CSS 模式跟 Google Fonts 結構完全相同**，AI 生成網頁與套用 `DESIGN.md` 時最穩定、最不會出錯。

### 🔍 我到底該 Copy 哪裡，AI 才會自動用對 emfont CDN？

多數 AI 對 Google Fonts 很熟，但對台灣開源字型在 **emfont** 的字型 ID 經常會猜錯（最常見的錯誤就是拿 FontBase `Details` 看到的 `ChenYuluoyan 2.0 Thin` 去拼網址，導致載入失敗 404）。

沒有放 `AGENTS.md` 時，**不要去 FontBase 抄名稱**，直接打開 [emfont 字型列表](https://font.emtech.cc/fonts) 點進你想用的字型頁面，照下圖從網頁上取得 3 項資訊，用這**唯一一種標準格式**貼給 AI：

![進到 emfont 字型頁面後，照這 3 步複製給 AI](./images/emfont-import-flow.svg)

```text
請將【主視覺標題 h1 / 全站內文】更換字型，規格如下：
- 引入 CDN：@import url("https://font.emtech.cc/css/ChenYuLuoYanMono");
- font-family：'ChenYuLuoYanMono', sans-serif
- font-weight：100
請只修改該元素，其餘文案與樣式保持不變。
```

> [!TIP]
> **換別款字型只要改這 3 個地方**：
> 1. 把網址尾端與 `font-family` 第一順位的 `ChenYuLuoYanMono`，換成該字型頁面網址最後一節的英文 ID（例如 `jfOpenHuninn`、`GenRyuMinTW`）。
> 2. 把 `font-weight` 換成該字型頁面上顯示支援的字重數字（例如粉圓體是 `400`）。
> 3. 把最前面的【目標範圍】換成你要套用的位置（例如 `h1`、`body` 或導覽列）。

---

## 三、學生必學：使用 WebFont 的基本 CSS 語法

看懂下面這張表，以後即使 AI 產出的字型大小、粗細或斜體不對勁，你也能直接看懂程式碼、請 AI 精準微調：

| CSS 語法 | 白話意思 | 常見寫法與數值說明 | 新手最常踩的雷 |
| :--- | :--- | :--- | :--- |
| **`@import url(...)`** | **從雲端下載字型檔** | 必須寫在 CSS 最上方第一行，例如 `@import url("https://font.emtech.cc/css/jfOpenHuninn");` | 只寫 `font-family` 卻忘記寫 `@import`（或 `<link>`），網頁就會退回系統預設新細明體 |
| **`font-family`** | **指定字體家族順序** | 依序寫 `'主字型', '備援中文字型', 通用分類`；通用分類有三種：`sans-serif`（無襯線）、`serif`（襯線）、`monospace`（等寬） | 名稱跟 emfont `@import` 尾端 ID 差一個字或大小寫不對，字體就會套用失敗 |
| **`font-weight`** | **字重（筆畫粗細）** | 用 `100`～`900` 表示：`100` 極細（Thin）、`300` 細體（Light）、`400` 標準（Regular）、`500` 中等（Medium）、`700` 粗體（Bold）、`900` 特粗（Black） | **字型有出這個數字才能用！** 例如 `ChenYuLuoYanMono` 只有 `100`，`jfOpenHuninn` 只有 `400`；硬寫 `700` 會被瀏覽器強制加粗變糊 |
| **`font-style`** | **字體姿態（正體／斜體）** | `normal`（標準正體）或 `italic`（斜體） | 英文襯線字常搭 `italic` 做強調；但**繁體中文字型大多沒有設計斜體**，硬加 `italic` 字會歪斜變形，中文請維持 `normal` |
| **`font-size` / `line-height`** | **字級大小 / 行高** | 網頁內文建議 `font-size: 16px`～`18px`；繁體中文行高建議 `line-height: 1.6`～`1.8` | 中文字筆畫多，行高太小（如 `1.2`）會整坨黏在一起，閱讀會很累 |
| **`letter-spacing`** | **字元間距（字距）** | 大標題或手寫體可微調為 `0.04em`～`0.08em`，讓字之間有一點呼吸感 | 內文設太寬會像一字一頓很難讀；一般內文保持 `normal` 或 `0.02em` 即可 |

### 實際寫進 CSS 長這樣（每一行都有註解）

```css
/* 1. 先從雲端下載字型（一定要放在 CSS 最前面） */
@import url("https://font.emtech.cc/css/ChenYuLuoYanMono");

/* 2. 套用到網頁的主視覺大標題 h1 */
h1 {
  font-family: 'ChenYuLuoYanMono', 'Noto Sans TC', sans-serif; /* 字型名稱 + 後備黑體 */
  font-weight: 100;       /* 對齊此字型支援的字重 100 (Thin) */
  font-style: normal;     /* 中文維持正體，不用斜體 */
  font-size: 48px;        /* 標題大小 */
  line-height: 1.3;       /* 標題行高（比內文緊湊） */
  letter-spacing: 0.05em; /* 稍微拉開字距，更有手寫呼吸感 */
}
```


---

## 四、英文字型推薦（中英混排的關鍵技巧）

中文網頁一定會出現 **英文品牌名、價錢數字（NT$ 480）、日期（2026.11.20）、數據圖表**。如果只寫 `Noto Sans TC`，裡面的英文字母和數字常常顯得偏窄、不夠精緻。

> [!TIP]
> **中英混排黃金法則：英文字型寫在前面、中文字型寫在後面！**
> 例如：`fontFamily: "'Plus Jakarta Sans', 'Noto Sans TC', sans-serif"`
> 瀏覽器遇到英文與數字時，會優先套用前面精緻的英文字型；遇到中文字時，才會自動往後找 `Noto Sans TC`。

以下都是 Google Fonts 上**免費且載入極快**的精選英文字型：

### 1. 無襯線字（現代 SaaS、極簡、介面、便當盒）
- **[Inter](https://fonts.google.com/specimen/Inter)**：UI 介面界的標準字，極高易讀性、表格與小字表現最好。
- **[Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)**：比 Inter 多了一點幾何圓潤感與現代品牌溫度，近年 SaaS 與設計工作室最常用。
- **[DM Sans](https://fonts.google.com/specimen/DM+Sans)**／**[Manrope](https://fonts.google.com/specimen/Manrope)**：幾何感明確、線條友善，與 `Noto Sans TC` 混排視覺重量非常平衡。

### 2. 個性幾何大標（瑞士格線、新粗野主義、策展活動）
- **[Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)**：帶有科技與微怪誕感的幾何無襯線字，特別適合新粗野主義、設計展、AI 產品。
- **[Outfit](https://fonts.google.com/specimen/Outfit)**／**[Syne](https://fonts.google.com/specimen/Syne)**：寬闊且有視覺張力的展示型標題字，適合做大字報或 Hero 主視覺。

### 3. 優雅襯線字（編輯雜誌、暗黑奢華、精品、咖啡館）
- **[Playfair Display](https://fonts.google.com/specimen/Playfair+Display)**：高對比時尚雜誌感，做精品或咖啡館的英文副標、數字編號非常好看。
- **[Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond)**：筆畫纖細古典、氣質高級，適合暗黑奢華、香氛、藝廊網站。
- **[Newsreader](https://fonts.google.com/specimen/Newsreader)**／**[Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif)**：現代編輯刊物感，適合長篇閱讀與文化類網站。

### 4. 等寬字型（價格、時間、編號、儀表板數據）
- **[JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)**：數字辨識度高、寬度固定不跳動，最適合價格、倒數計時與數據儀表板。
- **[Space Mono](https://fonts.google.com/specimen/Space+Mono)**／**[IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono)**：適合用在雜誌風日期標籤（`2026.11.20`）、票券編號或技術規格表。

---

## 自我檢核

- [ ] 我能區分 A 區（Google Fonts）與 B 區（台灣開源字型，網頁統一用 emfont CDN）的載入差異。
- [ ] 我知道進入 emfont 字型網頁後，要看哪 3 個地方並用唯一標準格式貼給 AI。
- [ ] 我看懂了 `font-family`、`font-weight`、`font-style`、`line-height` 等基本 WebFont CSS 語法。
- [ ] 我知道為什麼 `fontFamily` 必須把英文字型寫在中文字型前面。

---

[下一章：03. 寫進 DESIGN.md 與 AGENTS.md 自動化規範 →](./03_寫進DESIGN_md與AGENTS_md自動化規範.md)
