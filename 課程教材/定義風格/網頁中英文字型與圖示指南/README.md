# 網頁中英文字型與圖示指南

**字型是表達設計風格的重要元素。** 同樣是「週末書店」四個字，放在營業資訊上，你可能希望讀者一眼看清楚。放在新書展的海報上，你可能希望讀者感受到文學氣息。

![同樣的「週末書店」分別用黑體與明體呈現，可比較筆畫粗細與收筆的差異](./images/bookshop-type.svg)

本章會帶你選出能表達風格的字型、讓訪客在網頁上看得到它，再搭配風格一致的介面圖示（Icon）。

## 1. 平面設計用的是哪一台電腦的字型？

在桌面設計軟體製作海報時，通常可以直接選用自己電腦已安裝或啟用的 **本機字型（Local Fonts）**。把海報匯出成圖片後，文字外觀就固定在圖片裡，讀者不必安裝同一套字型。

如果把「週末書店」改成網頁上可以選取、複製的標題，誰負責把這四個字畫出來？

## 2. 網頁上的字由訪客的瀏覽器顯示

訪客的手機不一定有你電腦裡的字型。設計網頁時，可以從三種來源取得字型。

| 字型來源 | 瀏覽器去哪裡找？ | 適合的情境 |
| --- | --- | --- |
| 系統字型（System Fonts） | 訪客自己的裝置 | 營業時間、地址等資訊，可接受不同裝置的字型差異 |
| 網頁字型服務（Web Font Service） | 由 Google Fonts 等服務提供字型檔 | 想在不同裝置上呈現一致的書店招牌 |
| 自行託管（Self-hosting） | 從自己的網站載入字型檔 | 已有允許網頁使用的品牌字型，想自行管理檔案 |

<a id="web-fonts"></a>

## 3. 如何用階層式樣式表（CSS）套用字型？

**先讓瀏覽器取得字型，再用 `font-family` 指定使用順序。** 以下三種寫法擇一練習。

### 方法一｜直接使用系統字型

```css
body {
  /* 瀏覽器會依照逗號分隔的順序，由左到右為每個字元選擇字型。 */
  /* 1. system-ui：優先使用裝置的系統介面字型。 */
  /* 2. sans-serif：若前者缺字，再嘗試裝置上的無襯線字型。 */
  /* 3. 若兩者都缺字，瀏覽器會再嘗試其他可用字型。
        若仍找不到對應字形，畫面上可能會出現空心方框（□）。 */
  font-family: system-ui, sans-serif;
}
```

`system-ui` 優先採用裝置的介面字型，`sans-serif` 則指定無襯線字型作為備用。

### 方法二｜使用 Google Fonts

把這段放進網頁的 `<head>`，載入明體，並套用到主標題 `<h1>`。

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC&display=swap">
<style>
  h1 {
    /* "Noto Serif TC" 是一套字型的完整名稱，空格是名稱的一部分。 */
    /* 逗號分隔選用順序。前者無法顯示某個字時，瀏覽器會改用襯線類別（serif）中的字型。 */
    font-family: "Noto Serif TC", serif;
    font-weight: 400;
  }
</style>
```

只寫 `font-family` 不會自動連到 Google Fonts。上面的 `<link>` 負責引入字型樣式表，也可以在樣式表開頭用 `@import` 引入同一個網址，兩者擇一即可。

### 方法三｜用 `@font-face` 載入自己的字型檔

假設網站的 `/fonts/` 目錄有一個 `bookshop.woff2` 檔案，可以替它取名為 `Bookshop`，再把這個名稱用在標題上。

```css
@font-face {
  font-family: "Bookshop";
  src: url("/fonts/bookshop.woff2") format("woff2");
  font-display: swap;
}

h1 {
  font-family: "Bookshop", serif;
  font-weight: 400;
}
```

> **為什麼同一行字看起來像用了兩套字型？** 瀏覽器會依序尋找能顯示各個字元的字型。如果第一套字型只有英文字母，中文就會改用後面的備用字型（Fallback Font）。

<details>
<summary>中英混排時，為什麼通常把英文字型放在中文字型前面？</summary>

假設你希望「歡迎來到 Apple Store 2026」的英文與數字使用 Inter，繁體中文使用 Noto Sans TC。先確認兩套字型都已安裝或載入，再依下列順序設定。

```css
body {
  /* 1. 優先用 Inter 顯示它支援的字元，例如英文字母與數字。 */
  /* 2. 遇到 Inter 沒有的中文字，接著使用 Noto Sans TC。 */
  /* 3. 若兩套字型都缺字，再嘗試無襯線字型。 */
  font-family: "Inter", "Noto Sans TC", sans-serif;
}
```

| 文字 | 預期使用的字型 | 選用原因 |
| --- | --- | --- |
| 歡迎來到 | Noto Sans TC | Inter 沒有這些中文字形 |
| Apple Store | Inter | 第一套字型就能顯示這些英文字母 |
| 2026 | Inter | 第一套字型也包含數字 |

**如果把順序對調呢？**

```css
body {
  font-family: "Noto Sans TC", "Inter", sans-serif;
}
```

Noto Sans TC 也包含英文字母與數字，所以這句話通常會全部使用 Noto Sans TC。即使已載入 Inter，瀏覽器也用不到它。

**選字的關鍵是字形。** 瀏覽器會由左到右尋找能顯示該字元的字型。因此，想讓英文和數字有自己的風格時，通常把英文字型放在前面，再接中文字型，最後放通用字型類別。

</details>

> **課堂示範**　[為什麼只顯示「週末書店」四個字，也可能要下載整份字型？](./00_網頁字型下載與最佳化.md)

## 4. Google Fonts 有哪些字型支援繁體中文？

先從這三款開始。點選字型名稱，在預覽欄輸入「週末書店｜臺灣選書 2026」，比較中文字、英數字與標點的搭配。

| 字型 | 觀察筆畫 | 可以試用在哪裡？ |
| --- | --- | --- |
| [思源黑體（Noto Sans TC）](https://fonts.google.com/specimen/Noto+Sans+TC) | 筆畫粗細較均勻，輪廓清楚 | 導覽列、營業時間、內文 |
| [思源宋體（Noto Serif TC）](https://fonts.google.com/specimen/Noto+Serif+TC) | 橫細直粗，收筆有明顯裝飾 | 書展標題、專欄文章 |
| [霞鶩文楷繁體版（LXGW WenKai TC）](https://fonts.google.com/specimen/LXGW+WenKai+TC) | 筆畫帶有手寫的起伏 | 店主推薦語、讀書會邀請 |

更多選擇可到 [Google Fonts 繁體中文清單](https://fonts.google.com/?subset=chinese-traditional) 瀏覽。選定前，記得用實際的人名、地名與品牌名稱測試，確認有沒有缺字。

**動手試試看**：用方法二顯示「週末書店」，再把網址中的 `Noto+Serif+TC` 和樣式中的 `Noto Serif TC` 分別改成 `Noto+Sans+TC` 和 `Noto Sans TC`。維持相同字級與字重，你會選哪一款當書店招牌？試著從筆畫說明原因。

## 5. 網頁按鈕與導覽列該用什麼圖示？

**本課程的網頁介面不使用表情符號（Emoji）當作功能圖示（Icon），建議使用 Google Material Symbols。**

以「週末書店」為例，搜尋、收藏和購物車都放在同一排。表情符號在不同裝置上可能有不同的顏色與造型。選用同一套圖示，就能統一線條粗細、大小與顏色，讓圖示和旁邊的文字看起來協調。

到 [Google 圖示庫](https://fonts.google.com/icons) 選擇外框樣式（`Outlined`），試著搜尋這三個名稱。

| 網頁功能 | 圖示名稱 | 圖案 |
| --- | --- | --- |
| 搜尋書籍 | `search` | 放大鏡 |
| 收藏書籍 | `favorite` | 愛心 |
| 查看購物車 | `shopping_cart` | 購物車 |

### 實作：替「搜尋書籍」按鈕加上放大鏡

這裡用 **圖示字型（Icon Font）** 載入放大鏡。和前面的文字字型一樣，先載入字型，再指定哪個元素使用它。

```html
<!-- 放在 <head> 內，只載入這個範例需要的放大鏡 -->
<link rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined&amp;icon_names=search&amp;display=block">
<style>
  .book-search {
    display: inline-flex;
    align-items: center;
    gap: 0.4em;
    font-size: 1rem;
    color: #134d48;
  }

  /* 圖示大小跟著按鈕文字調整，顏色沿用按鈕的文字顏色 */
  .book-search .material-symbols-outlined {
    font-size: 1.25em;
  }
</style>

<!-- 放在 <body> 內的搜尋表單中 -->
<button type="submit" class="book-search">
  <span class="material-symbols-outlined" aria-hidden="true">search</span>
  搜尋書籍
</button>
```

圖示字型會把 `search` 顯示成放大鏡。按鈕已有「搜尋書籍」文字，因此用 `aria-hidden="true"` 讓螢幕閱讀器略過裝飾圖示，避免重複朗讀。

> **動手試試看**　把放大鏡改成愛心。記得把網址中的 `icon_names=search` 改成 `icon_names=favorite`，再把 `<span>` 內的 `search` 改成 `favorite`，按鈕文字也改成「收藏書籍」。

更多載入方式請參閱 [Google Material Symbols 官方指南](https://developers.google.com/fonts/docs/material_symbols)。

## 延伸實作

| 章節 | 想進一步學什麼？ |
| --- | --- |
| [00 網頁字型下載與最佳化](./00_網頁字型下載與最佳化.md) | 比較完整字型與分檔下載，觀察瀏覽器的實際請求 |
| [01 字體從哪來與 FontBase 字型管理](./01_字體從哪來與FontBase字型管理.md) | 管理電腦上的字型 |
| [02 繁體中文與英文字型推薦與 emfont 載入](./02_繁體中文與英文字型推薦與emfont載入.md) | 練習中英混排，認識更多字型 |
| [03 寫進 DESIGN.md 與 AGENTS.md 自動化規範](./03_寫進DESIGN_md與AGENTS_md自動化規範.md) | 記錄專案的字型與圖示規則 |

[⬅️ 返回主目錄](../../../README.md) ｜ [下一章 ➔](./01_字體從哪來與FontBase字型管理.md)
