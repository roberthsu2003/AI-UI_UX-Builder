# 第七章｜在 Antigravity 完成網頁

[課程教材](../../README.md) › [定義風格](../README.md) › [網頁中英文字型與圖示指南](./README.md) › **第七章**（共九章）

## 1. 把設計規格交給 Antigravity

在 [Antigravity](https://antigravity.google/) 開啟練習專案。使用[第 0 章](./00_下載週末書店練習網頁.md)練習包時，請開啟解壓縮後的資料夾，指定修改 `weekend-books.html`。將這段提示詞（Prompt）交給代理（Agent）。

```text
請只編輯解壓縮後的 weekend-books.html，不要重新建立頁面。
請只修改〈夾在書裡的星期六〉的字型，保留全文、原有字級、行距、顏色和版面。
文章大標題與三個小標題改用 Noto Sans TC，字重 700。
九段內文改用 Noto Serif TC，字重 400。
磚紅色引文改用 LXGW WenKai TC，字重 400。
書店名稱、導言、作者、目錄與選書區維持原樣。
在【1 載入字型】用 Google Fonts 載入兩套 Noto 的 400、700 和 LXGW WenKai TC 的 400，保留圖示連結。
在 2C 修改 .story h2、.story h3、.story blockquote，在 2D 修改 .story section p。
保留 2A、2B 與搜尋功能。不要引用我電腦上的字型路徑。
完成後啟動預覽，告訴我改了哪些設定。
```

## 2. 對照程式碼

**先找載入位置**　搜尋 `【1 載入字型】`。兩套 Noto 都要保留原稿的字重，因為書店名稱仍用明體 700，導言仍用黑體 400。各自使用一行連結或合併成以下一行都可以。

```html
<!-- 兩套 Noto 各載入兩種字重，文楷只載入標準體。 -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC:wght@400&amp;family=Noto+Sans+TC:wght@400;700&amp;family=Noto+Serif+TC:wght@400;700&amp;display=swap">
```

**再找套用位置**　搜尋 `2C`、`2D`。檢查每條規則的字型家族（`font-family`）和字重（`font-weight`）。

| 選擇器（Selector） | 畫面中的文字 | 修改後 |
| --- | --- | --- |
| `.story h2`、`.story h3` | 文章大標題與小標題 | Noto Sans TC 700 |
| `.story section p` | 九段內文 | Noto Serif TC 400 |
| `.story blockquote` | 磚紅色引文 | LXGW WenKai TC 400 |

## 3. 用 Chrome 驗證訪客看到的結果

![網路面板看載入請求，計算後樣式看生效規則，實際算繪字型才顯示最後選用的字型。](./images/browser-font-check.svg)

1. 開啟預覽網址，對文章大標題「夾在書裡的星期六」按右鍵選「檢查」（`Inspect`）。
2. 在元素面板（`Elements`）選取標題，打開計算後樣式（`Computed`），查看底部實際算繪字型（`Rendered Fonts`）。文章大標題應顯示 Noto Sans TC。再分別檢查第一段與引文，應看到 Noto Serif TC 和 LXGW WenKai TC。
3. 在網路面板（`Network`）選字型（`Font`），重新整理。若只顯示備用字型，先檢查請求是否失敗，再查樣式是否被其他規則覆蓋。

**交作業**　繳交書店首頁截圖，以及文章大標題、第一段和引文各自的實際字型名稱。比較換字前後的第一段，說明你覺得哪一版比較好讀。若能在另一台沒裝 FontBase 的裝置開啟網站，也試著比較兩邊的顯示。

[回看第一章的字型分檔實驗](./01_網頁字型與圖示觀念.md#download)

---

[⬅️ 上一章｜在 pen.dev 套用字型](./06_pen.dev套用字型.md) ｜ [🏠 回章節目錄](./README.md) ｜ [下一章｜將字型與圖示寫入專案規範 ➔](./08_將字型與圖示寫入專案規範.md)
