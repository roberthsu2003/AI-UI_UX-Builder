# 課程字型資源包

[字型與圖示總覽](../README.md) › **課程字型資源包** › [FontBase 操作](../01_字體從哪來與FontBase字型管理.md)

## 學生下載

只練習網頁載入時，可以直接使用 Google Fonts 或 emfont。要在電腦上試排，建議先下載 **01 基本包**。想做手寫或文藝風格的中文標題，請選 **04 emfont**，中英混排再搭配 **05 英文設計包**。

| 下載壓縮檔（ZIP） | 容量 | 收錄字型 |
| --- | ---: | --- |
| [01 繁體中文基本包](https://github.com/roberthsu2003/AI-UI_UX-Builder/releases/download/fonts-v1.0/01_TC_Core.zip) | 43.1 MB | Noto Sans TC、Noto Serif TC、LXGW WenKai TC |
| [02 繁體中文進階包](https://github.com/roberthsu2003/AI-UI_UX-Builder/releases/download/fonts-v1.0/02_TC_Extra.zip) | 75.5 MB | Chiron GoRound TC、Cactus Classical Serif、Chocolate Classical Sans、LXGW WenKai Mono TC |
| [03 香港字型選用包](https://github.com/roberthsu2003/AI-UI_UX-Builder/releases/download/fonts-v1.0/03_HK_Extra.zip) | 110.5 MB | Chiron Hei HK、Chiron Sung HK、Noto Sans HK、Noto Serif HK |
| [04 emfont 手寫與文藝包](https://github.com/roberthsu2003/AI-UI_UX-Builder/releases/download/fonts-v1.0/04_emfont_TC.zip) | 260.1 MB | 辰宇落雁體、芫荽、源流明體、源樣明體、源雲明體 |
| [05 英文設計包](https://github.com/roberthsu2003/AI-UI_UX-Builder/releases/download/fonts-v1.0/05_EnglishFonts.zip) | 1.01 MB | Fraunces、Bodoni Moda、Caveat、Bebas Neue、Monoton、Unbounded |

## 04 emfont 手寫與文藝包

這一包收錄 5 套繁體中文字型，共 21 個字型檔。解壓縮後，將 `04_emfont_TC` 加入 FontBase，就能用「週末書店」四個字比較不同風格。

| 字型 | emfont 字型識別碼（ID） | 建議試排 |
| --- | --- | --- |
| 辰宇落雁體 | `ChenYuLuoYan` | 筆畫纖細，適合店主簽名或手寫短句 |
| 芫荽（一般版） | `Iansui` | 帶有楷書筆觸，適合讀書會邀請函 |
| 源流明體（台灣版） | `GenRyuMinTW` | 字形修長，適合復古書展標題 |
| 源樣明體（台灣版） | `GenYoMinTW` | 傳統印刷風格，適合文學專欄 |
| 源雲明體（台灣版） | `GenWanMinTW` | 筆畫柔和，適合詩集與生活品牌 |

**把字型用在網頁上**　FontBase 只在自己的電腦啟用字型。請到 [emfont 字型庫](https://font.emtech.cc/fonts) 試字，再依照 [emfont 繁體中文字型實作](../02-1_emfont繁體中文字型實作.md) 載入字型。把範例中的 `jfOpenHuninn` 換成上表的識別碼，並確認選用的字重有提供。

## 05 英文設計包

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

## 學生操作：用 FontBase 管理下載的字型

1. 下載老師發布的壓縮檔，解壓縮到固定位置，例如「文件」中的「課程字型」。
2. 在 FontBase 選擇新增監控資料夾（`Add` → `Watched folder`），加入已下載並解壓縮的資料夾，例如 `01_TC_Core`。
3. 搜尋一套已下載的字型，例如基本包的 Noto Sans TC，輸入「週末書店 Weekend Books 2026」預覽，點選字型旁的圓圈啟用需要的款式。

> **請保留解壓縮後的資料夾。** FontBase 會直接讀取監控資料夾內的檔案。移動或刪除資料夾可能讓字型無法使用。詳見 [FontBase 官方匯入教學](https://fontba.se/learn/adding-fonts)。

各字型的授權與著作權聲明請參閱解壓縮後各字型資料夾內的 `OFL.txt`。

[⬅️ 上一頁](../01_字體從哪來與FontBase字型管理.md) ｜ [🏠 回總覽](../README.md) ｜ [下一章：Google Fonts 選字 ➔](../01-1_GoogleFonts繁體中文選字指南.md)
