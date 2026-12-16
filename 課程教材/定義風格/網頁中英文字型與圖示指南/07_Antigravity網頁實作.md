# 第七章｜在 Antigravity 完成網頁

[課程教材](../../README.md) › [定義風格](../README.md) › [網頁中英文字型與圖示指南](./README.md) › **第七章**（共九章）

## 1. 把設計規格交給 Antigravity

在 [Antigravity](https://antigravity.google/) 開啟練習專案。使用[第 0 章](./00_下載週末書店練習網頁.md)練習包時，請開啟解壓縮後的資料夾，指定修改 `weekend-books.html`。將這段提示詞（Prompt）交給代理（Agent）。

```text
請在目前專案實作「週末書店」首頁的字型。請直接編輯 weekend-books.html，若已符合規格就保留原樣。
若已有頁面，保留原有版面與其他元件，只修改書店標題及介紹文字。
使用 Google Fonts 載入 Noto Serif TC 700 和 Noto Sans TC 400。
主標題「週末書店」用 Noto Serif TC，40px，字重 700，備用字型 serif。
內文「每週六，一起讀一本好書。」用 Noto Sans TC，18px，字重 400，備用字型 sans-serif。
頁面語言使用 zh-Hant。不要引用我電腦的字型檔路徑。
完成後啟動預覽，告訴我在哪個檔案載入字型、在哪裡套用樣式。
```

## 2. 檢查兩件事

1. **去哪裡下載？** 對照 [第四章的載入連結](./04_從FontBase到GoogleStitch.md)，確認網站有提供兩個字型來源及需要的字重。若專案使用框架的字型載入工具，檢查對應設定即可。
2. **套用在哪裡？** 標題應該優先使用 `"Noto Serif TC", serif`，內文應該優先使用 `"Noto Sans TC", sans-serif`。確認沒有把兩者寫反。

## 3. 用 Chrome 驗證訪客看到的結果

![網路面板看載入請求，計算後樣式看生效規則，實際算繪字型才顯示最後選用的字型。](./images/browser-font-check.svg)

1. 開啟預覽網址，對標題按右鍵選「檢查」（`Inspect`）。
2. 在元素面板（`Elements`）選取標題，打開計算後樣式（`Computed`），查看底部實際算繪字型（`Rendered Fonts`）。標題應顯示 Noto Serif TC。對內文再做一次，應顯示 Noto Sans TC。
3. 在網路面板（`Network`）選字型（`Font`），重新整理。若只顯示備用字型，先檢查請求是否失敗，再查樣式是否被其他規則覆蓋。

**交作業**　繳交書店首頁截圖，以及標題和內文各自的實際字型名稱。用一句話說明為什麼你選擇明體做標題。若能在另一台沒裝 FontBase 的裝置開啟網站，也試著比較兩邊的顯示。

[回看第一章的字型分檔實驗](./01_網頁字型與圖示觀念.md#download)

---

[⬅️ 上一章｜在 pen.dev 套用字型](./06_pen.dev套用字型.md) ｜ [🏠 回章節目錄](./README.md) ｜ [下一章｜將字型與圖示寫入專案規範 ➔](./08_將字型與圖示寫入專案規範.md)
