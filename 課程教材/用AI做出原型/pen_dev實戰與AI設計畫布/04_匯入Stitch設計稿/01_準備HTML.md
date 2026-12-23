# 從 Stitch 匯出首頁 HTML

第 04 章　[本章導覽](./README.md) ｜ **準備 HTML** ｜ [請代理重建](./02_請代理重建.md) ｜ [比對與修正](./03_比對與修正.md)

> **中文查找**　重建畫面時，可請代理用中文列出各區的底色、文字顏色和綁定來源。　[色彩變數](../02_為什麼需要設計庫/02_色彩.md#本篇小字典)

## 1　從 Stitch 匯出 .zip

1. 在 Stitch 開啟山城小旅行的 **首頁桌機版**。
2. 點右側 `...` → `Export`（`⌘⇧E`），選擇 `.zip` 下載。
3. 解壓縮後，裡面會有這個畫面的 HTML 檔和截圖。

> 匯出方式和 Stitch 課程第 05 章相同，畫面不熟悉可以回頭看〈[預覽、匯出與交棒](../../Google_Stitch實戰與AI設計畫布/05_預覽匯出與交棒/README.md)〉。這一章只需要桌機版首頁，不用合併手機版。

## 2　放進專案資料夾

在第 3 章建立的「山城小旅行」資料夾裡，新增 `stitch` 資料夾，放入：

- **HTML 檔**：改名為 `home.html`。
- **截圖**：如果壓縮檔裡有，改名為 `home.png`，第 3 篇比對時會用到。

完成後，「山城小旅行」資料夾裡應該有：

- `DESIGN.md`
- `mountain.lib.pen`
- `stitch/home.html`
- `stitch/home.png`（若有）
- 第 3 章的 `website-A.pen`、`website-B.pen` 等設計稿

## 3　先用瀏覽器打開確認

用瀏覽器開啟 `stitch/home.html`，確認畫面和 Stitch 裡看到的一樣。

- **需要連上網路**：Stitch 的 HTML 會從網路載入字型、圖示和圖片，離線打開可能缺圖或字型不同。
- **確認是桌機版**：把瀏覽器視窗拉寬，看到的應該是你在 Stitch 做的桌機版面。

## 4　認識 HTML 裡有什麼

不需要看懂程式碼，但知道 HTML 裡有哪些東西，下一篇就能判斷代理有沒有漏做。

| HTML 裡的內容 | 在 pen.dev 會變成 |
| --- | --- |
| 區塊（`header`、`section`、`div`） | 外框（Frame），用彈性排版（Flex Layout）排列 |
| 標題、段落、按鈕文字 | 可編輯的文字（Text） |
| 顏色，例如 `bg-[#2F6B4F]` | 綁定設計庫的變數，例如 `品牌主色` |
| 圖示，例如 `<span class="material-symbols-outlined">` | pen.dev 的圖示（Icon）節點 |
| 圖片（`<img>`） | 圖片填色，或先用灰色佔位框代替 |
| 按鈕、行程卡片 | 設計庫的 `button-primary`、`route-card` 實例 |

<details>
<summary>想看看 HTML 長什麼樣子？</summary>

用 Antigravity 打開 `stitch/home.html`，可以看到類似這樣的片段：

```html
<section class="max-w-[1200px] mx-auto py-24">
  <h2 class="font-serif text-4xl text-[#1F2A24]">精選一日遊</h2>
  <div class="grid grid-cols-3 gap-6">
    <article class="bg-white rounded-[14px] p-5 border border-[#E3DED3]">…</article>
  </div>
</section>
```

`class` 裡的文字是 Tailwind CSS 的樣式寫法，例如 `gap-6` 代表間距 24px、`rounded-[14px]` 代表圓角 14px。代理會讀這些樣式，再對應到設計庫的變數。你的 HTML 內容會依 Stitch 產生的結果而不同。

</details>

---

[⬅️ 本章導覽](./README.md) ｜ [🏠 課程總覽](../README.md) ｜ [請代理重建 ➔](./02_請代理重建.md)
