# 第六章｜在 pen.dev 套用字型

[課程教材](../../README.md) › [定義風格](../README.md) › [網頁中英文字型與圖示指南](./README.md) › **第六章**（共九章）

## 1. 重做同一張書店設計稿

把[第 0 章](./00_下載週末書店練習網頁.md)的 `weekend-books-desktop.png` 拖到畫布上，放在練習區旁邊，對照標題與內文。圖片本身不能直接改字。

<details>
<summary>想把已公開的網頁匯入成可編輯圖層？</summary>

如果老師已將範例發布到 GitHub Pages，在 pen.dev 網頁版的 `Import a website` 找到 `Website URL`，貼上老師提供的公開頁面網址，按 `Import`。本專案若從 `docs/` 發布，網址如下。

```text
https://roberthsu2003.github.io/AI-UI_UX-Builder/demos/weekend-books.html
```

先確認這個網址能顯示書店首頁。若尚未發布，請用上方的圖片對照法。匯入後在圖層（`Layers`）中選取文字，核對字型與換行。[官方匯入說明](https://docs.pencil.dev/core-concepts/import-and-export)

</details>

開啟 Pencil 的 `.pen` 文件，按 `T` 在畫布上分別建立「週末書店」和「每週六，一起讀一本好書。」兩個文字物件。先從選單找字型，缺少時才匯入。

## 2. 找不到字型時，從基本包匯入

![先查 Pencil 字型選單，找得到就直接使用，找不到才匯入並儲存到目前文件。](./images/pencil-font-choice.svg)

1. 選取文字，在文字排版區（`Typography`）開啟字型選單。若已找到需要的字型與字重，直接選用即可。
2. 若找不到，點選新增自訂字型（`Add custom fonts`）。若這份文件已匯入過字型，請選管理自訂字型（`Manage custom fonts`）。
3. 選取或拖入 `.ttf`、`.otf`、`.woff` 或 `.woff2` 字型檔，按下儲存（`Save`）。回到文字排版區選用字型，確認中英文顯示與換行位置。

> [!IMPORTANT]
> 匯入的字型**只在目前這份文件中可用**。搬移或分享設計稿時，請將匯入的字型檔與 `.pen` 檔一起保留。詳見 [Pencil 官方字型操作說明](https://docs.pencil.dev/core-concepts/drawing-and-editing#text-and-fonts)。


在 `01_GoogleFonts_TC_Core` 裡，從 `Noto_Serif_TC` 選標題用的字型檔，從 `Noto_Sans_TC` 選內文用的字型檔。兩者檔名只差幾個字母，選好後再看一次家族名稱。

## 3. 套用並檢查換行

- 標題選 `Noto Serif TC`，字重 700，字級 40 像素。
- 內文選 `Noto Sans TC`，字重 400，字級 18 像素。

如果請設計代理（Agent）代為調整，可以貼上這段提示詞。

```text
只調整目前畫布上的兩個文字物件。標題「週末書店」用 Noto Serif TC 700，
內文「每週六，一起讀一本好書。」用 Noto Sans TC 400。
保留原來的字級、位置與文字框寬度。若缺字型請指出名稱，先不要替換。
```

**完成檢查**　確認沒有缺少字型的警告，選取兩個文字物件核對字重。若句尾被裁切，調整文字框寬度後再比較。

<details>
<summary>一份文件能用，另一份文件卻找不到字型？</summary>

先確認目前開啟的是哪一份 `.pen` 文件。匯入的自訂字型只在該份文件可用。開啟另一份文件時，請重新檢查字型選單，必要時在這份文件中匯入原檔。

</details>

---

[⬅️ 上一章｜在 Figma 套用字型](./05_Figma套用字型.md) ｜ [🏠 回章節目錄](./README.md) ｜ [下一章｜在 Antigravity 完成網頁 ➔](./07_Antigravity網頁實作.md)
