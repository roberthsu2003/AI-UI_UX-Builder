# 第二章｜下載與解壓縮字型

[課程教材](../../../README.md) › [定義風格](../../README.md) › [網頁中英文字型與圖示指南](../README.md) › **第二章**（共八章）

## 學生下載

1. 點選表格第一列的 **01 繁體中文基本包**。確認下載的是 `01_TC_Core.zip`，其餘四包留待延伸練習。
2. 將壓縮檔完整解壓縮到「文件」中的「課程字型」，保留各資料夾內的授權文件。
3. 打開 `01_TC_Core`，確認看得到 `Noto_Serif_TC` 和 `Noto_Sans_TC`。下一章會用 FontBase 管理整個基本包，不必逐一安裝。

![將 01_TC_Core.zip 解壓縮，選取包含三套字型的 01_TC_Core 資料夾加入 FontBase。](../images/unzip-folder.svg)

> 若打開 GitHub 發布頁，請選附件（`Assets`）裡的字型包。標示 `Source code` 的檔案是教材原始碼。

| 下載壓縮檔（ZIP） | 容量 | 收錄字型 |
| --- | ---: | --- |
| [01 繁體中文基本包](https://github.com/roberthsu2003/AI-UI_UX-Builder/releases/download/fonts-v1.0/01_TC_Core.zip) | 43.1 MB | Noto Sans TC、Noto Serif TC、LXGW WenKai TC |
| [02 繁體中文進階包](https://github.com/roberthsu2003/AI-UI_UX-Builder/releases/download/fonts-v1.0/02_TC_Extra.zip) | 75.5 MB | Chiron GoRound TC、Cactus Classical Serif、Chocolate Classical Sans、LXGW WenKai Mono TC |
| [03 香港字型選用包](https://github.com/roberthsu2003/AI-UI_UX-Builder/releases/download/fonts-v1.0/03_HK_Extra.zip) | 110.5 MB | Chiron Hei HK、Chiron Sung HK、Noto Sans HK、Noto Serif HK |
| [04 emfont 手寫與文藝包](https://github.com/roberthsu2003/AI-UI_UX-Builder/releases/download/fonts-v1.0/04_emfont_TC.zip) | 260.1 MB | 辰宇落雁體、芫荽、源流明體、源樣明體、源雲明體 |
| [05 英文設計包](https://github.com/roberthsu2003/AI-UI_UX-Builder/releases/download/fonts-v1.0/05_EnglishFonts.zip) | 1.01 MB | Fraunces、Bodoni Moda、Caveat、Bebas Neue、Monoton、Unbounded |

<details>
<summary>選讀：手寫與英文標題試排</summary>

#### emfont 手寫與文藝包

這一包收錄 5 套繁體中文字型，共 21 個字型檔。解壓縮後，將 `04_emfont_TC` 加入 FontBase，就能用「週末書店」四個字比較不同風格。

| 字型 | emfont 字型識別碼（ID） | 建議試排 |
| --- | --- | --- |
| 辰宇落雁體 | `ChenYuLuoYan` | 筆畫纖細，適合店主簽名或手寫短句 |
| 芫荽（一般版） | `Iansui` | 帶有楷書筆觸，適合讀書會邀請函 |
| 源流明體（台灣版） | `GenRyuMinTW` | 字形修長，適合復古書展標題 |
| 源樣明體（台灣版） | `GenYoMinTW` | 傳統印刷風格，適合文學專欄 |
| 源雲明體（台灣版） | `GenWanMinTW` | 筆畫柔和，適合詩集與生活品牌 |

**把字型用在網頁上**　FontBase 只在自己的電腦啟用字型。請到 [emfont 字型庫](https://font.emtech.cc/fonts) 試字，再依照 [emfont 繁體中文字型實作](../01_網頁字型與圖示觀念.md#emfont) 載入字型。把範例中的 `jfOpenHuninn` 換成上表的識別碼，並確認選用的字重有提供。

#### 英文設計包

下載 `05_EnglishFonts.zip` 後，請先完整解壓縮，再用瀏覽器開啟 `字型試排.html`。試排頁會從同一資料夾讀取字型，無須先安裝。也可以點選下表的名稱到 Google Fonts 試字。

| 英文字型 | 設計用途 | 觀察重點 | 建議搭配的中文標題 |
| --- | --- | --- | --- |
| [Fraunces](https://fonts.google.com/specimen/Fraunces) | 復古書店 | 渾圓的襯線帶有老招牌的味道 | 源流明體 |
| [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda) | 時尚雜誌 | 粗細對比鮮明，適合大字與留白 | 源雲明體 |
| [Caveat](https://fonts.google.com/specimen/Caveat) | 手寫旅誌 | 像在照片旁留下的鉛筆筆記 | 辰宇落雁體 |
| [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue) | 展覽海報 | 窄長的大寫字適合醒目的展期標題 | 思源黑體 |
| [Monoton](https://fonts.google.com/specimen/Monoton) | 復古音樂節 | 多重平行線像霓虹燈管，短字最清楚 | 思源黑體 |
| [Unbounded](https://fonts.google.com/specimen/Unbounded) | 未來科技展 | 寬扁的幾何字形需要較寬的版面 | 思源黑體 |

**課堂練習**　輸入「Weekend Books 2026」，先為獨立書店挑一款，再為同一家書店的爵士樂之夜挑一款。從筆畫、字寬或留白說明選擇。這六款主要用於英文標題，中文搭配字型需另外載入。


</details>

各套字型的授權與著作權聲明收在對應資料夾的 `OFL.txt`。

<details>
<summary>更多選字參考：中英混排與特色字型</summary>

以下是額外的選字建議，部分字型須從原作者或 Google Fonts 另行取得。課堂的五個下載包以本章開頭的清單為準。

##### 中文標題與內文

先用實際的繁體中文標題、人名與標點試排。下表也收錄日文字型供風格比較，使用前要特別留意缺字與字形差異。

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

##### B. 再到 emfont 找台灣特色字型

想呈現圓潤、手寫或復古風格，可以到 [emfont 字型庫](https://font.emtech.cc/fonts) 搜尋下列字型。網頁載入時請使用服務提供的字型識別碼（ID），本機設計才需要參考下載欄。

| 字型名稱 | 本機字型名稱（Figma / pen.dev） | emfont 網頁字型 ID | 風格與適合用途 | 本機字型檔下載 |
| :--- | :--- | :--- | :--- | :--- |
| **jf open 粉圓** | `jf-openhuninn-2.1` | `jfOpenHuninn` | justfont 針對台灣繁體排版調校的圓體，圓潤飽滿不幼稚（柔和療癒、親子、美食飲品） | [⬇️ 下載 .ttf (v2.1)](https://github.com/justfont/open-huninn-font/releases/download/v2.1/jf-openhuninn-2.1.ttf) |
| **源流明體** | `GenRyuMin2 TW` | `GenRyuMinTW` | 筆畫帶有人文抑揚頓挫的復古明體，極具雜誌印刷韻味（編輯雜誌、老宅、文創策展） | [⬇️ 下載台灣版 .otf (.zip)](https://github.com/ButTaiwan/genryu-font/releases/download/v2.100/GenRyuMin2TW-otf.zip) |
| **源樣黑體** | `GenYoGothic2 TW` | `GenYoGothicTW` | 帶有傳統鉛字印刷溫度與現代比例的黑體（文化品牌、展覽活動、特色標題） | [⬇️ 下載台灣版 .otf (.zip)](https://github.com/ButTaiwan/genyog-font/releases/download/v2.100/GenYoGothic2TW-otf.zip) |
| **Cubic 11（俐方體 11 號）** | `Cubic 11` | `Cubic11` | 專為繁體中文設計的 11×11 像素字型，不缺台灣用字（復古科技、遊戲專題、新粗野主義） | [⬇️ 下載 .ttf](https://github.com/ACh-K/Cubic-11/raw/main/fonts/ttf/Cubic_11.ttf) |
| **辰宇落雁體** | `ChenYuluoyan 2.0` / `ChenYuluoyan 2.0 Thin` | `ChenYuLuoYan`（僅字重 `100`） | 自然流暢的台灣開源鋼筆手寫體（主視覺單句感性標語、品牌簽名點綴，不適合長篇內文） | [⬇️ 下載 .ttf (v2.0)](https://github.com/Chenyu-otf/chenyuluoyan_thin/releases/download/v2.0/ChenYuluoyan-2.0-Thin.ttf) |


##### 英文字型放在哪裡？

若希望「週末書店 Weekend Books 2026」的英文與數字使用 Plus Jakarta Sans，請先載入兩款字型，再把英文字型放在前面。瀏覽器遇到缺少的中文字形時，才會接著找 Noto Sans TC。

```css
body {
  font-family: "Plus Jakarta Sans", "Noto Sans TC", sans-serif;
}
```

##### 1. 無襯線字（現代 SaaS、極簡、介面、便當盒）
- **[Inter](https://fonts.google.com/specimen/Inter)**：UI 介面界的標準字，極高易讀性、表格與小字表現最好。
- **[Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)**：比 Inter 多了一點幾何圓潤感與現代品牌溫度，近年 SaaS 與設計工作室最常用。
- **[DM Sans](https://fonts.google.com/specimen/DM+Sans)**／**[Manrope](https://fonts.google.com/specimen/Manrope)**：幾何感明確、線條友善，與 `Noto Sans TC` 混排視覺重量非常平衡。

##### 2. 個性幾何大標（瑞士格線、新粗野主義、策展活動）
- **[Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)**：帶有科技與微怪誕感的幾何無襯線字，特別適合新粗野主義、設計展、AI 產品。
- **[Outfit](https://fonts.google.com/specimen/Outfit)**／**[Syne](https://fonts.google.com/specimen/Syne)**：寬闊且有視覺張力的展示型標題字，適合做大字報或 Hero 主視覺。

##### 3. 優雅襯線字（編輯雜誌、暗黑奢華、精品、咖啡館）
- **[Playfair Display](https://fonts.google.com/specimen/Playfair+Display)**：高對比時尚雜誌感，做精品或咖啡館的英文副標、數字編號非常好看。
- **[Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond)**：筆畫纖細古典、氣質高級，適合暗黑奢華、香氛、藝廊網站。
- **[Newsreader](https://fonts.google.com/specimen/Newsreader)**／**[Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif)**：現代編輯刊物感，適合長篇閱讀與文化類網站。

##### 4. 等寬字型（價格、時間、編號、儀表板數據）
- **[JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)**：數字辨識度高、寬度固定不跳動，最適合價格、倒數計時與數據儀表板。
- **[Space Mono](https://fonts.google.com/specimen/Space+Mono)**／**[IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono)**：適合用在雜誌風日期標籤（`2026.11.20`）、票券編號或技術規格表。

</details>

**完成檢查**　確認已解壓縮，並記下基本包所在位置。啟用監控後，請保留這個資料夾。

---

[⬅️ 上一章｜網頁字型與圖示觀念](../01_網頁字型與圖示觀念.md) ｜ [🏠 回章節目錄](../README.md) ｜ [下一章｜安裝 FontBase 與試排 ➔](../03_FontBase安裝與試排.md)
