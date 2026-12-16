# 02-1. 用 emfont 替親子共讀活動換上粉圓體

[總覽](./README.md) › [02 中英文字型推薦](./02_繁體中文與英文字型推薦與emfont載入.md) › **02-1 emfont 實作** › [03 設計規範](./03_寫進DESIGN_md與AGENTS_md自動化規範.md)

「週末書店」的內文已經用 Google Fonts 的 Noto Sans TC。現在要讓親子活動的標題更親切，可以只替這行字換上圓潤的 jf open 粉圓，其他文字維持原來的樣式。

## 1. 到 emfont 試字

開啟 [emfont 字型庫](https://font.emtech.cc/fonts)，輸入「週末書店｜親子共讀 2026」，比較以下幾種風格。

| 字型 | 可以觀察什麼？ | 試用位置 |
| --- | --- | --- |
| jf open 粉圓 | 筆畫末端是否圓潤？ | 親子活動標題 |
| 源流明體 | 橫畫與直畫的粗細差距有多大？ | 老書展海報 |
| 辰宇落雁體 | 手寫筆觸縮小後還清楚嗎？ | 店主的一句推薦語 |

選好字型後，記下**字型識別碼（ID）與字重（Weight）**。以粉圓為例，識別碼是 `jfOpenHuninn`，字重是 `400`。請保留大小寫，別用電腦上的字型檔名拼網址。

下圖以另一款字型 `ChenYuLuoYanMono` 示範查找位置。接下來的粉圓練習請使用 `jfOpenHuninn`。

![從 emfont 字型頁取得識別碼、字重與載入資訊](./images/emfont-import-flow.svg)

## 2. 只改活動標題

把以下範例另存為 `bookshop.html`，連網後以瀏覽器開啟。比較標題與內文中相同的「親子共讀」四個字。

```html
<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <title>週末書店</title>
  <!-- Google Fonts 提供內文字型 -->
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC&display=swap">
  <!-- emfont 提供活動標題字型，網址最後的 400 是字重 -->
  <link rel="stylesheet" href="https://font.emtech.cc/css/jfOpenHuninn/400">
  <style>
    body { font-family: "Noto Sans TC", sans-serif; }
    .event-title {
      /* 優先使用粉圓，缺字時沿用內文字型 */
      font-family: "jfOpenHuninn", "Noto Sans TC", sans-serif;
      font-weight: 400;
    }
  </style>
</head>
<body>
  <h1 class="event-title">親子共讀</h1>
  <p>親子共讀，從一起翻開一本書開始。</p>
</body>
</html>
```

**動手驗證**　暫時移除標題的 `class="event-title"`，重新載入後觀察筆畫末端。再加回去，確認只有標題換成粉圓。若看不出差異，先核對網址與 `font-family` 裡的識別碼是否一致。

<details>
<summary>進階：如何改用樣式表匯入，或只載入固定標題？</summary>

如果想把設定放在階層式樣式表（CSS），可以用下列寫法取代 emfont 的 `<link>`，放在其他樣式規則之前。原本的 `font-family` 仍要保留。

```css
@import url("https://font.emtech.cc/css/jfOpenHuninn/400");
```

如果標題固定為「親子共讀」，也可以把上面的網址換成下面這個版本。參數 `words` 指定需要的文字，`min=true` 進一步縮小字型檔。

```css
@import url("https://font.emtech.cc/css/jfOpenHuninn?weight=400&words=親子共讀&min=true");
```

標題改成「親子共讀日」時，記得把「日」也補進網址。若文字經常更換，保留前面的字重版本比較方便。

</details>

<details>
<summary>進階：另一種做法是用程式掃描頁面文字</summary>

下例是獨立的替代方案，使用 emfont 的指令碼（JavaScript）掃描指定元素。使用上方樣式表範例時，不必再加這段。

```html
<h1 class="emfont-jfOpenHuninn">老宅裡的日常微光</h1>

<script type="module">
  import "https://font.emtech.cc/emfont.js";
  emfont.init();
</script>
```

</details>

<details>
<summary>如何請人工智慧（AI）協助修改現有網頁？</summary>

```text
請只將 .event-title 活動標題套用 jf open 粉圓。
在 head 引入 https://font.emtech.cc/css/jfOpenHuninn/400
字型順序為 "jfOpenHuninn", "Noto Sans TC", sans-serif，字重 400。
保留原本的內文字型、文案與版面。
```

</details>

參考 [emfont 快速入門](https://font.emtech.cc/docs/setup) 與[字型載入參數](https://font.emtech.cc/docs/css)。

[⬅️ 上一章](./02_繁體中文與英文字型推薦與emfont載入.md) ｜ [🏠 回總覽](./README.md) ｜ [下一章：設計規範 ➔](./03_寫進DESIGN_md與AGENTS_md自動化規範.md)
