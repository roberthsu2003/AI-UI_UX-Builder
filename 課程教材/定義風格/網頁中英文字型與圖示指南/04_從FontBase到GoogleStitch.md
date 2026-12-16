# 第四章｜從 FontBase 到 Google Stitch

[課程教材](../../README.md) › [定義風格](../README.md) › [網頁中英文字型與圖示指南](./README.md) › **第四章**（共八章）

## 1. 從 FontBase 取得排版樣式

在預覽頁（`Preview`）選取標題範例，設定思源宋體（Noto Serif TC）粗體。使用頁面上的樣式複製功能，將階層式樣式表（CSS）貼到文字編輯器。再用內文重做一次。若版本或畫面不同，直接依上一章的筆記寫出這兩條規則即可。

```css
h1 { font-family: "Noto Serif TC", serif; font-weight: 700; }
p  { font-family: "Noto Sans TC", sans-serif; font-weight: 400; }
```

`font-family` 決定優先使用哪套字，`font-weight` 決定粗細。兩個值就足以寫出明確的換字要求。

## 2. 分清楚本機下載與網頁載入

![把字型家族與字重寫入 Stitch 提示詞，另外保留 Google Fonts 樣式表連結給網頁使用。](./images/style-and-source.svg)

| 你要做什麼？ | 到哪裡操作？ |
| --- | --- |
| 給桌面工具使用 | 第二章已下載基本包。要另找字型，可到 [Google Fonts](https://fonts.google.com/?subset=chinese-traditional&lang=zh_Hant) 選字型，按 `Get font`，再選下載選項。 |
| 讓瀏覽器取得字型 | 在 Google Fonts 選好兩套字型後，使用 `Get embed code` 取得嵌入碼。核對字重，將樣式表連結留給第七章。 |

FontBase 複製的樣式可以描述設計。Stitch 無法從這段文字直接取得你電腦裡的字型檔。本例的網頁載入連結如下。

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400&amp;family=Noto+Serif+TC:wght@700&amp;display=swap">
```

## 3. 用提示詞（Prompt）請 Google Stitch 換字型

開啟 [Google Stitch](https://stitch.withgoogle.com/)，選擇已有的書店畫面。若是空白專案，先輸入「設計一個書店首頁，標題是週末書店，內文是每週六，一起讀一本好書。」再針對該畫面送出下列要求。

```text
只修改這個畫面的文字樣式，保留原本的文案、版面、圖片與配色。
主標題「週末書店」使用 Noto Serif TC，字重 700。
內文「每週六，一起讀一本好書。」使用 Noto Sans TC，字重 400。
若指定字型無法套用，請告訴我哪一套無法使用，以及目前使用的替代字型。
```

**檢查結果**　比較修改前後的「書」字與內文。若能檢視產生的程式碼，搜尋兩個家族名稱與字重。若只能看到預覽，先記下外觀差異，到第七章再驗證瀏覽器實際使用的字型。

[FontBase 預覽功能說明](https://fontba.se/updates) ｜ [Google Stitch 官方介紹](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-updates/)

<details>
<summary>為什麼不能把本機檔名直接貼給 Stitch？</summary>

FontBase 顯示的字型家族、下載檔名和網頁服務識別碼可能不同。例如粉圓在 Google Fonts 使用 `Huninn`，在 emfont 使用 `jfOpenHuninn`。提示詞要註明家族、來源與字重。若預覽工具不支援指定來源，先記錄差異，留到第七章載入並確認。

</details>

---

[⬅️ 上一章｜安裝 FontBase 與試排](./03_FontBase安裝與試排.md) ｜ [🏠 回章節目錄](./README.md) ｜ [下一章｜在 Figma 套用字型 ➔](./05_Figma套用字型.md)
