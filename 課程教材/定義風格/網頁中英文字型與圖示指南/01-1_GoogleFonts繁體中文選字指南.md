# 01-1. 如何在 Google Fonts 挑選繁體中文字型？

[總覽](./README.md) › [01 本機字型](./01_字體從哪來與FontBase字型管理.md) › **01-1 Google Fonts 選字** › [02 中英文字型搭配](./02_繁體中文與英文字型推薦與emfont載入.md)

> **第一步，先看右側的語言選單（Language），選擇繁體中文（Chinese (Traditional)）。**

> [直接開啟已選取繁體中文的 Google Fonts](https://fonts.google.com/?subset=chinese-traditional&lang=zh_Hant)

![在右側語言選單選擇 Chinese (Traditional)，再用相同的中文試排](./images/google-fonts-language.svg)

## 1. 先選語言，再看字型

1. 開啟 [Google Fonts 首頁](https://fonts.google.com/)，在右側找到 `Language`。若畫面只顯示篩選按鈕（`Filters`），先展開篩選面板。
2. 選取 **繁體中文**（`Chinese (Traditional)`）。如果從上方連結進入，確認選單已顯示這個選項即可。
3. 在預覽欄貼上「週末書店｜臺灣選書 2026，歡迎光臨！」，讓每款字型顯示相同的文字。保持相同字級，比較「書」的橫畫、「灣」的細節與數字的寬度。

**為什麼要先選語言？** 只在預覽欄打中文，遇到不支援中文的字型時，瀏覽器可能借用備用字型（Fallback Font）。這時換了好幾套字型，英文一直變，中文卻看起來都一樣。先篩選繁體中文，再用真實文案測試，才容易看出差別。

## 2. 從網站用途挑選字型

第一次練習，先比較三款就好。用 Noto Sans TC 排營業時間、Noto Serif TC 排文學展標題，再用 Huninn 排親子活動標題。把後兩款互換，看看哪一款更能傳達活動的氣氛。

以下依 [Google Fonts 公開字型資料](https://fonts.google.com/metadata/fonts) 中的繁體中文標記（`chinese-traditional`）整理出 16 款。點選名稱可直接試字。線上清單會更新，實際結果也會受其他篩選條件影響。

### 內文與導覽列

| Google Fonts 字型名稱 | 可選字重 |
| --- | --- |
| [Noto Sans TC](https://fonts.google.com/specimen/Noto+Sans+TC) | 100、200、300、400、500、600、700、800、900 |
| [Chiron Hei HK](https://fonts.google.com/specimen/Chiron+Hei+HK) | 200、300、400、500、600、700、800、900 |
| [Chocolate Classical Sans](https://fonts.google.com/specimen/Chocolate+Classical+Sans) | 400 |

### 書展標題與閱讀文章

| Google Fonts 字型名稱 | 可選字重 |
| --- | --- |
| [Noto Serif TC](https://fonts.google.com/specimen/Noto+Serif+TC) | 200、300、400、500、600、700、800、900 |
| [Cactus Classical Serif](https://fonts.google.com/specimen/Cactus+Classical+Serif) | 400 |
| [UoqMunThenKhung](https://fonts.google.com/specimen/UoqMunThenKhung) | 400 |

### 圓潤的品牌與活動標題

| Google Fonts 字型名稱 | 可選字重 |
| --- | --- |
| [Huninn](https://fonts.google.com/specimen/Huninn) | 400 |
| [Chiron GoRound TC](https://fonts.google.com/specimen/Chiron+GoRound+TC) | 200、300、400、500、600、700、800、900 |

### 手寫、展示與等寬排版

| Google Fonts 字型名稱 | 可選字重 |
| --- | --- |
| [Iansui](https://fonts.google.com/specimen/Iansui) | 400 |
| [LXGW WenKai TC](https://fonts.google.com/specimen/LXGW+WenKai+TC) | 300、400、700 |
| [LXGW WenKai Mono TC](https://fonts.google.com/specimen/LXGW+WenKai+Mono+TC) | 300、400、700 |
| [LXGW Marker Gothic](https://fonts.google.com/specimen/LXGW+Marker+Gothic) | 400 |
| [WDXL Lubrifont TC](https://fonts.google.com/specimen/WDXL+Lubrifont+TC) | 400 |

### 注音教學

| Google Fonts 字型名稱 | 可選字重 |
| --- | --- |
| [Bpmf Huninn](https://fonts.google.com/specimen/Bpmf+Huninn) | 400 |
| [Bpmf Iansui](https://fonts.google.com/specimen/Bpmf+Iansui) | 400 |
| [Bpmf Zihi Kai Std](https://fonts.google.com/specimen/Bpmf+Zihi+Kai+Std) | 400 |

## 3. 選定前，確認字重和實際用字

- **要用粗體嗎？** 若內文需要標準體（`400`）、標題需要粗體（`700`），Noto Sans TC 兩者都有。粉圓（Huninn）只提供 `400`，可以用字級或留白凸顯標題。
- **是台灣讀者習慣的字形嗎？** 例如 Chiron Hei HK 採香港字形，先用實際的品牌名稱、地名與標點試排。繁體中文篩選也無法保證每個生僻字都收錄。
- **要用哪個名稱載入？** 同樣想用粉圓，Google Fonts 使用 `Huninn`，[emfont 的實作範例](./02-1_emfont繁體中文字型實作.md) 使用 `jfOpenHuninn`。選一個來源，依該服務提供的名稱設定即可。

<details>
<summary>動手試試看：用 Google Fonts 的粉圓排出「週末書店」</summary>

把下面的連結與樣式放進網頁的 `<head>`，再把標題放進 `<body>`。

```html
<!-- 放在 <head> -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Huninn&display=swap">
<style>
  h1 { font-family: "Huninn", sans-serif; font-weight: 400; }
</style>

<!-- 放在 <body> -->
<h1>週末書店｜親子共讀</h1>
```

把網址中的 `Huninn` 換成 `Noto+Serif+TC`，並把樣式改成 `font-family: "Noto Serif TC", serif;`，觀察相同標題的筆畫末端有什麼變化。

</details>

[⬅️ 上一章](./01_字體從哪來與FontBase字型管理.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章：中英文字型搭配 ➔](./02_繁體中文與英文字型推薦與emfont載入.md)
