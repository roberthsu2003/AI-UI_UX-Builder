# 內建輸出 HTML

第 06 章　[本章導覽](./README.md) ｜ **內建輸出 HTML** ｜ [請 AI 輸出網頁](./02_請AI輸出網頁.md) ｜ [預覽與驗收](./03_預覽與驗收.md)

pen.dev 不需要 AI，就能把選取的圖層轉成 HTML。這一篇先用內建功能輸出首頁，看看設計稿轉成程式碼後長什麼樣子。

## 1　選取首頁，開啟 Code 區塊

1. 開啟 `website-stitch.pen`，在圖層面板（`Layers`）點選首頁最外層的框架。
2. 在右側屬性面板找到 `Code` 區塊。
3. 格式選 **HTML + CSS**。另一個選項 `HTML + Tailwind` 會用 Tailwind 的樣式類別，等你學過 Tailwind 再試。

> 要選取 **最外層的首頁框架**，輸出的才是整頁。只選其中一個區塊，就只會輸出那個區塊。

## 2　設定並輸出

1. 開啟程式碼輸出設定（`Code export settings`），勾選包含 HTML 架構（`Include HTML scaffold`）。勾選後會得到含有 `<html>`、`<head>` 的完整網頁檔，可以直接用瀏覽器打開。
2. 同一個設定裡可以選擇圖片等素材的輸出方式，先保留預設值。
3. 按 `Export HTML`，存到「山城小旅行」資料夾，新增 `export` 資料夾放進去。

只想看一小段程式碼時，可以改按 `Copy HTML`，把 HTML 複製到剪貼簿。

---

[⬅️ 本章導覽](./README.md) ｜ [🏠 課程總覽](../README.md) ｜ [請 AI 輸出網頁 ➔](./02_請AI輸出網頁.md)
