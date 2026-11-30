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

沒有放 `AGENTS.md` 時，**不要去 FontBase 抄名稱**，直接到 [emfont 字型列表](https://font.emtech.cc/fonts) 點進你想用的字型頁面，把下面這幾項資訊告訴 AI 即可：

#### 1. 告訴 AI 使用 emfont 時，建議提供的 4 項核心資訊

1. **emfont 字型頁面網址（或字型 ID）**：例如 `https://font.emtech.cc/fonts/ChenYuLuoYanMono`（網址最後一節就是它的標準 ID，或直接寫出「辰宇落雁體 Mono」加上網址）。
2. **CDN 引入網址（CSS `@import` 或 `<link>`）**：格式固定為 `@import url("https://font.emtech.cc/css/<字型ID>");`。
3. **欲套用的 `font-family` 與字重（`font-weight`）**：`font-family` 第一順位必須跟網址最後的 `<字型ID>` 完全一致（例如 `'ChenYuLuoYanMono', sans-serif`），並標明該字型支援的字重（如 `100` Thin 或 `400` Regular）。
4. **欲套用的範圍（選填）**：明確告訴 AI 是要「全站套用」、「僅主視覺大標題 `h1` 套用」，還是「特定區塊（如導覽列、按鈕）套用」。

#### 2. 可以直接複製給 AI 的 3 個 Prompt 範本

##### 範本 1：直接貼 emfont 字型頁面網址 ＋ 指定範圍（最簡潔推薦）

```text
請幫我將畫面上標題（h1）的字型更換為 emfont 上的字型。
字型頁面網址：https://font.emtech.cc/fonts/ChenYuLuoYanMono
請從網址最後一節取得字型 ID，透過 https://font.emtech.cc/css/ChenYuLuoYanMono 引入 CDN；字重請用 Thin (100)，其餘內文與排版保持不變。
```

##### 範本 2：帶完整 CSS 代碼規格（最精準、零失誤）

```text
請將主視覺標題 h1 更換字型，規格如下：
- 引入 CDN：@import url("https://font.emtech.cc/css/ChenYuLuoYanMono");
- font-family：'ChenYuLuoYanMono', sans-serif
- font-weight：100
請只修改該元素，保持既有文案「老宅裡的日常微光：木日 Kibi」與其他樣式不變。
```

##### 範本 3：全站更換中文字型

```text
請透過 emfont CDN 替換全站中文字型：
- 引入 CDN：@import url("https://font.emtech.cc/css/jfOpenHuninn");
- font-family 設為：'jfOpenHuninn', 'jf-openhuninn-2.1', 'Noto Sans TC', sans-serif
請將全站標題與內文一併更新。
```

---

## 三、英文字型推薦（中英混排的關鍵技巧）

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
- [ ] 我知道為什麼 `fontFamily` 必須把英文字型寫在中文字型前面。
- [ ] 我能為自己的網站選出「英文＋中文」標題與內文的混排組合。

---

[下一章：03. 寫進 DESIGN.md 與 AGENTS.md 自動化規範 →](./03_寫進DESIGN_md與AGENTS_md自動化規範.md)
