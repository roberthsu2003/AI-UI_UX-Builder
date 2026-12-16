# 第四章｜從 FontBase 到 Google Stitch

[課程教材](../../README.md) › [定義風格](../README.md) › [網頁中英文字型與圖示指南](./README.md) › **第四章**（共九章）

在 FontBase 挑到喜歡的字型後，怎麼讓 Google Stitch 知道你想用哪一款？先記下**字型家族、字重、字型樣式**，再告訴它要修改哪一段文字。兩個工具不需要直接連線。

## 先把書店範例帶入 Stitch

在 [Google Stitch](https://stitch.withgoogle.com/) 的新專案附上[第 0 章](./00_下載週末書店練習網頁.md)的 `weekend-books-desktop.png`，再輸入以下提示詞。先確認文字可以編輯，再練習替換字型。

```text
請依照參考圖建立「週末書店」首頁，保留左側長文、右側插畫與目錄、書封、共讀會與原有文案。
〈夾在書裡的星期六〉的文章大標題、導言、三個小標題、九段內文與引文都要做成可分別編輯的文字，不要用整張圖片當網頁背景。
主標題用 Noto Serif TC 700，40px。內文用 Noto Sans TC 400，18px。
```

若文章有缺字，從練習包的 `article.txt` 複製全文補齊。接著可用[第 0 章](./00_下載週末書店練習網頁.md)的換字型提示詞，分別修改文章大標題、小標題、內文與引文。

**直接做換字練習**　先確認畫面有三個小標題、九段內文與磚紅色引文，再用下方的換字提示詞修改這篇文章。

<details>
<summary>想自己挑另一套字型？展開看 FontBase 示範。請在副本試做，保留原稿供換字後比較。</summary>

## 1. 看懂 FontBase 畫面上的字型名稱

以下用[第二章](./課程字型資源包/README.md)的「03 香港字型選用包」示範。只有基本包也能跟著看圖練習，後面會用回「週末書店」原本的兩套字型。

![FontBase 樣式頁。左側選取 03_HK_Extra，上方顯示 Chiron Hei HK - Extra Light Italic，右上角預覽字級為 42px。](./images/fontbase-chiron-hei-hk.png)

看畫面上方的 **Chiron Hei HK - Extra Light Italic**。先從連字號拆開，左邊是家族名稱，右邊再分成粗細和斜體兩項。

| 從畫面讀到的內容 | 代表什麼？ | 寫進提示詞或樣式表的值 |
| --- | --- | --- |
| `Chiron Hei HK` | 字型家族（Font Family） | `font-family: "Chiron Hei HK", sans-serif;` |
| `Extra Light` | 特細字重（Font Weight） | `font-weight: 200;` |
| `Italic` | 斜體樣式（Font Style） | `font-style: italic;` |

右上角的 `42px` 是**目前的預覽字級**。想沿用這個大小才加上 `font-size: 42px;`。如果只想換字型，就在提示詞中要求保留原字級。

## 2. 看左側資料夾，就知道提示詞要寫哪個來源

先在 FontBase 左側的 `FOLDERS` 選擇課程資料夾，再從右側抄下字型家族與樣式。資料夾名稱中間的英文就是課程建議使用的網頁字型服務。

| 課程資料夾 | 提示詞中的字型來源 |
| --- | --- |
| `01_GoogleFonts_TC_Core` | Google Fonts |
| `02_GoogleFonts_TC_Extra` | Google Fonts |
| `03_GoogleFonts_HK_Extra` | Google Fonts |
| `04_emfont_TC` | emfont |
| `05_GoogleFonts_English` | Google Fonts |

上方截圖是舊版的 `03_HK_Extra`，新版改名為 `03_GoogleFonts_HK_Extra`。因此，這次可以直接寫「使用 Google Fonts 的 Chiron Hei HK」。資料夾名稱用來辨認來源，不必貼給 Stitch。

<details>
<summary>如果是自己另外下載的字型，怎麼查來源？</summary>

若路徑開頭是 `/Providers/Google/`，表示來自 FontBase 的 Google 字型庫。其他來源可依下列步驟確認。

1. **抄下家族名稱。** 例如 `Chiron Hei HK`。需要核對時，可以開啟詳細資料（`Details`）。搜尋時先省略 `Extra Light Italic` 和檔名。
2. **先查 Google Fonts。** 在 [Chiron Hei HK 字型頁](https://fonts.google.com/specimen/Chiron+Hei+HK) 核對家族名稱，再確認有沒有需要的字重與斜體。本例要找的是字重 `200` 的斜體。
3. **找不到就查 [emfont 字型庫](https://font.emtech.cc/fonts)。** 若有收錄，記下服務提供的字型識別碼（ID）和字重。例如辰宇落雁體使用 `ChenYuLuoYan`。若兩邊都找不到，可改選相近字型，或在授權允許時自行託管。

> **還沒確認來源時，也可以先請 Google Stitch 協助。** 試著輸入「我想用 Chiron Hei HK，字重 200、斜體。請先確認目前能否套用。如果無法確認，請告訴我，先保留原字型。」最後仍要核對產生的樣式與網頁實際顯示結果。

</details>

## 3. 把畫面上的設定寫成提示詞（Prompt）

在 [Google Stitch](https://stitch.withgoogle.com/) 開啟已有「週末書店」標題的畫面。想試試截圖中的特細斜體，可以直接貼上這段話。

```text
請只修改首頁主標題「週末書店」，使用 Google Fonts 的 Chiron Hei HK。
字重 200（Extra Light），字型樣式為斜體（Italic），字級 42px。
保留原本的內文、版面、圖片與配色。
如果無法套用指定字型或樣式，請說明哪一項無法套用，以及實際使用的替代設定。
```

**核對結果**　先看標題有沒有變細、向右傾斜，再確認內文維持原樣。外觀相似時，還要核對產生的樣式設定。

<details>
<summary>想直接貼上階層式樣式表（CSS）？展開查看同一個範例</summary>

若主標題使用 `h1`，可以把下列設定附在提示詞後面，並註明只修改首頁主標題。

```css
h1 {
  font-family: "Chiron Hei HK", sans-serif;
  font-weight: 200;
  font-style: italic;
  font-size: 42px;
}
```

這段只指定外觀。製作網頁時，還要從 [Google Fonts 的 Chiron Hei HK 頁面](https://fonts.google.com/specimen/Chiron+Hei+HK) 取得包含字重 200 斜體的載入設定。

</details>

## 4. 回到課堂範例，從 FontBase 複製排版樣式

回到第三章的兩套字型。若剛才試過特細斜體，接下來要把主標題改回粗體、直立的明體。

在預覽頁（`Preview`）選取標題範例，設定思源宋體（Noto Serif TC）粗體。使用頁面上的樣式複製功能，將階層式樣式表（CSS）貼到文字編輯器。再用內文重做一次。若版本或畫面不同，直接依上一章的筆記寫出這兩條規則即可。

```css
h1 { font-family: "Noto Serif TC", serif; font-weight: 700; }
p  { font-family: "Noto Sans TC", sans-serif; font-weight: 400; }
```

`font-family` 決定優先使用哪套字，`font-weight` 決定粗細。兩個值就足以寫出明確的換字要求。

## 5. 分清楚本機下載與網頁載入

![把字型家族與字重寫入 Stitch 提示詞，另外保留 Google Fonts 樣式表連結給網頁使用。](./images/style-and-source.svg)

| 你要做什麼？ | 到哪裡操作？ |
| --- | --- |
| 給桌面工具使用 | 第二章已下載基本包。要另找字型，可到 [Google Fonts](https://fonts.google.com/?subset=chinese-traditional&lang=zh_Hant) 選字型，按 `Get font`，再選下載選項。 |
| 讓瀏覽器取得字型 | 在 Google Fonts 選好兩套字型後，使用 `Get embed code` 取得嵌入碼。核對字重，將樣式表連結留給第七章。 |

FontBase 複製的樣式可以描述設計。Stitch 無法從這段文字直接取得你電腦裡的字型檔。以下連結只示範原稿的兩套字型。換字後要增加的字重與文楷請看[第七章](./07_Antigravity網頁實作.md)。

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400&amp;family=Noto+Serif+TC:wght@700&amp;display=swap">
```

</details>

## 替同一篇文章換字型

選取剛才建立的書店畫面。先保留一份原稿，再把這段提示詞（Prompt）交給 Stitch。

```text
請只修改〈夾在書裡的星期六〉的字型，保留全文、原有字級、行距、顏色和版面。
文章大標題與三個小標題改用 Noto Sans TC，字重 700。
九段內文改用 Noto Serif TC，字重 400。
磚紅色引文改用 LXGW WenKai TC，字重 400。
書店名稱、導言、作者、目錄與選書區維持原樣。
請使用 Google Fonts。若無法使用指定字型，請列出無法套用的項目。
```

**核對結果**　比較「一張沒有寫完的清單」與下方第一段。小標題應是粗黑體，內文應是明體。確認引文「書籤替人記住讀到哪一頁」換成文楷，頁首「週末書店」仍是明體。只有預覽時，先記錄外觀差異，第七章再用瀏覽器確認網頁實際使用的字型。

[FontBase 預覽功能說明](https://fontba.se/updates) ｜ [Google Stitch 官方介紹](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-updates/)

<details>
<summary>為什麼不能把本機檔名直接貼給 Stitch？</summary>

FontBase 顯示的字型家族、下載檔名和網頁服務識別碼可能不同。例如粉圓在 Google Fonts 使用 `Huninn`，在 emfont 使用 `jfOpenHuninn`。提示詞要註明家族、來源與字重。若預覽工具不支援指定來源，先記錄差異，留到第七章載入並確認。

</details>

---

[⬅️ 上一章｜安裝 FontBase 與試排](./03_FontBase安裝與試排.md) ｜ [🏠 回章節目錄](./README.md) ｜ [下一章｜在 Figma 套用字型 ➔](./05_Figma套用字型.md)
