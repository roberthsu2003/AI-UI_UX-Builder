# 第三章｜安裝 FontBase 與試排

[課程教材](../../README.md) › [定義風格](../README.md) › [網頁中英文字型與圖示指南](./README.md) › **第三章**（共九章）

這一章要為「週末書店」選出標題和內文字型。先用同一句文字比較兩套字型，再把選好的字型加入收藏集，方便下次開啟專案時找到它們。

## 1. 安裝 FontBase，認識主畫面

到 [FontBase 官網](https://fontba.se/) 下載適合自己電腦的版本，依畫面指示安裝並開啟。已經看到下方畫面的同學，直接從左下角的 **新增（Add）** 開始。

![FontBase 主畫面。左下角是 Add，上方是 Search fonts，下方顯示英文試排句。左側 Active 為 0，右下角顯示 1 Selected。](./images/fontbase-main.png)

**先分清楚兩個輸入欄位。** 上方輸入「要找哪一套字型」，下方輸入「想讓字型顯示哪一句話」。

| 畫面位置 | 你會看到 | 操作方式 |
| --- | --- | --- |
| 左下角 | `＋ Add` | 加入剛解壓縮的課程字型資料夾 |
| 左側 | `FOLDERS` | 展開資料夾，只看課程字型 |
| 上方中央 | `Search fonts...` | 輸入 `Noto`，縮小字型清單 |
| 畫面最下方 | `The quick brown fox…` | 點入欄位，把預設英文換成自己的試排文字 |
| 右上方 | 滑桿與 `42px` | 拖曳滑桿，調整清單裡的預覽字級 |

> **看圖找答案**　右下角的 `1 Selected` 表示選取了一個項目，左側的 `Active 0` 表示目前透過 FontBase 啟用的數量是零。選取後可以操作這個項目，還要點名稱前的圓圈才會啟用。

## 2. 從左下角加入課程字型

先將[第二章的基本包](./課程字型資源包/README.md) `01_TC_Core.zip` 完整解壓縮到「文件」中的「課程字型」資料夾。

若解壓縮後看到舊名稱 `01_TC_Core`，請先將它改為 `01_GoogleFonts_TC_Core`，再加入 FontBase。這樣看左側資料夾就知道要用 Google Fonts。

![選取 01_GoogleFonts_TC_Core 這一層，即可一起管理下方的三套字型。](./images/unzip-folder.svg)

1. 點左下角的 `＋ Add`，在選單中選擇監控資料夾（`Watched`）。
2. 在選取視窗中找到「文件 → 課程字型」，選取 **`01_GoogleFonts_TC_Core` 整個資料夾**，再確認選取。
3. 點左側 `FOLDERS` 旁的三角形展開清單，找到並點選 `01_GoogleFonts_TC_Core`。若只看到子資料夾，展開後可分別查看 `Noto_Serif_TC` 與 `Noto_Sans_TC`。

**完成檢查**　左側能找到基本包，右側能看到課程字型。監控模式會直接讀取這個位置的檔案，請保留解壓縮後的資料夾。

## 3. 把英文範例換成「週末書店」

1. 點畫面最下方的英文句子。在欄位內按 `⌘ + A`（macOS）或 `Ctrl + A`（Windows），貼上 `週末書店 Weekend Books 2026`。
2. 在上方 `Search fonts...` 輸入 `Noto`，找出 `Noto Serif TC` 和 `Noto Sans TC`。若只看到其中一套，先清除搜尋，再點左側 `All` 重新搜尋。
3. 先維持相同的預覽字級，例如截圖中的 42 像素。觀察「書」字的橫畫與直畫，再看數字 `2026`。調整這裡的滑桿只會改變預覽大小。

![黑體與明體的筆畫比較](./images/bookshop-type.svg)

**試著回答**　哪一套的橫畫比較細？如果要讓「週末書店」看起來像一本書的封面，你會選哪一套？

## 4. 建立收藏集，再啟用字型

![監控資料夾指定檔案位置，收藏集用來分類，啟用後支援本機字型的軟體才能使用。](./images/fontbase-actions.svg)

### 把這次選的字型放在一起

1. 展開左側收藏集（`COLLECTIONS`），找到清單下方的 `New collection` 欄位。
2. 輸入「週末書店」，按下 `Enter`。
3. 從右側清單把 `Noto Serif TC` 拖到「週末書店」，當收藏集反白時放開。再用同樣方式加入 `Noto Sans TC`。
4. 清除上方的搜尋條件，點左側「週末書店」，確認兩套都在。加入收藏集不會搬動原始檔案。

### 讓桌面軟體可以使用

1. 點字型名稱左邊的空心圓圈 `○`，確認圓圈變成綠色。兩套字型各操作一次。
2. 點左側已啟用清單（`Active`），確認能找到兩套字型。若已亮綠點，就不必再點一次。
3. 設計時讓 FontBase 保持開啟。若其他桌面軟體還找不到字型，先重新開啟該軟體。

<details>
<summary>左側還有 All、Recent、Favorites、Inactive，該看哪一個？</summary>

| 清單 | 什麼時候使用？ |
| --- | --- |
| 全部（`All`） | 想搜尋整個字型庫時 |
| 最近使用（`Recent`） | 想找回最近使用的字型時 |
| 我的最愛（`Favorites`） | 想找回點過愛心的常用字型時 |
| 未啟用（`Inactive`） | 已加入字型庫，想確認哪些尚未透過 FontBase 啟用時 |

截圖中的數量會因電腦而異。課堂只需核對這次使用的兩套字型。

</details>

## 5. 打開字型家族，確認名稱與字重

在右側清單**按兩下字型**，或將滑鼠移到字型上，點選檢視（`View`）。在字型家族頁找到以下頁籤。

| 頁籤 | 這次要做什麼？ |
| --- | --- |
| 樣式（`Styles`） | 從上方抄下字型家族名稱，查看有哪些樣式 |
| 字形（`Glyphs`） | 查看單一字元的形狀。免費版顯示數量有限 |
| 多字級預覽（`Waterfall`） | 比較大字和小字。若是可變字型（Variable Font），可查看左側的字重等調整滑桿 |

> **只有一個字型檔，能選粗體嗎？** 基本包的兩套思源字型都採用可變字型。若沒有看到分開的粗體檔，請到 `Waterfall` 查看字重軸（`wght`），試著比較 `400` 和 `700`。

## 6. 用預覽頁搭配標題與內文

前面用同一句話比較字型，現在要看兩套字放在同一頁的效果。

1. 回到字型清單，對 `Noto Serif TC` 按右鍵，選 `Use as Preview Font A`。
2. 對 `Noto Sans TC` 按右鍵，選 `Use as Preview Font B`。
3. 從左側工具列進入預覽頁（`Preview`）。選取標題文字區塊，套用 `Font A`，再選內文區塊，套用 `Font B`。
4. 分別選取兩個區塊，依下表調整字級與字重。若要只改標題，請先選取標題區塊再調整。

| 位置 | 試排文字 | 字型家族 | 字重 | 字級 |
| --- | --- | --- | --- | --- |
| 標題（`Font A`） | 週末書店 | `Noto Serif TC` | 700 | 40 像素 |
| 內文（`Font B`） | 每週六，一起讀一本好書。 | `Noto Sans TC` | 400 | 18 像素 |

## 7. 從 FontBase 的檔案路徑寫出換字提示詞

假設你在 FontBase 試排「週末書店」，想把這款手寫風格的字型用在網頁主標題。先看預覽文字上方的路徑，找出**字型來源、字型家族與字重**。

![FontBase 顯示基本包中的 LXGWWenKaiTC-Light.ttf，下面是「週末書店」的試排效果。](./images/fontbase-lxgw-wenkai-light.png)

| 從左到右讀路徑 | 可以知道什麼？ | 交給編輯器的設定 |
| --- | --- | --- |
| `01_GoogleFonts_TC_Core` | 課程資料夾標示的網頁字型來源 | Google Fonts |
| `LXGW_WenKai_TC` | 字型家族（Font Family），其中 `TC` 表示繁體中文 | 霞鶩文楷（`LXGW WenKai TC`） |
| `LXGWWenKaiTC-Light.ttf` | 檔名中的 `Light` 代表細體 | 字重（Font Weight）為 `300` |

這是課程字型包的命名方式。換成其他來源的檔案時，請到字型家族頁或 [Google Fonts 的霞鶩文楷頁面](https://fonts.google.com/specimen/LXGW+WenKai+TC) 核對正式名稱。左側的空心圓圈表示尚未在 FontBase 啟用，仍然可以先記下規格。

### 在網頁版編輯器或 Antigravity 中怎麼說？

截圖沒有指定這套字要用在哪裡，也看不出網頁原有的字級、行高和字距。若只想換主標題，可以把以下提示詞（Prompt）貼到 Google Stitch 或 Antigravity。

```text
請只修改首頁主標題「週末書店」。
從 Google Fonts 載入 LXGW WenKai TC，使用細體（Light），字重 300，直立正體。
保留原本的字級、行高、字距、顏色和版面，其他文字維持原樣。
若目前的編輯器無法套用這款字型，請告訴我原因，先保留原字型。
```

<details>
<summary>查看網頁程式碼，分清楚「載入字型」與「套用字型」</summary>

以下假設首頁主標題是 `<h1 class="bookshop-title">週末書店</h1>`。將下列內容放入網頁的 `<head>`。網址中的 `wght@300` 和樣式中的 `font-weight: 300` 要互相對應。

```html
<!-- 從 Google Fonts 取得霞鶩文楷的細體樣式表 -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC:wght@300&amp;display=swap">
<style>
  /* 只套用到書店主標題 */
  .bookshop-title {
    font-family: "LXGW WenKai TC", serif;
    font-weight: 300;
    font-style: normal;
  }
</style>
```

這裡選用 `serif` 作為備用字型類別。網頁訪客無法讀取你電腦裡的課程資料夾，因此不能直接把截圖中的檔案路徑當成下載網址。完成後可依[第七章](./07_Antigravity網頁實作.md)確認瀏覽器實際使用的字型。

</details>

**帶到第四章**　霞鶩文楷是讀取路徑的練習。下一章請帶著第 6 節的試排紀錄，主標題用 `Noto Serif TC`（700），內文用 `Noto Sans TC`（400），再請 Google Stitch 套用。

<details>
<summary>FontBase 官方操作教學</summary>

- [加入與監控資料夾](https://fontba.se/learn/adding-fonts)
- [管理收藏集](https://fontba.se/learn/collections)
- [啟用字型](https://fontba.se/learn/font-activation)
- [查看字型家族](https://fontba.se/learn/family)
- [使用預覽頁](https://fontba.se/learn/preview-page)

</details>

<details>
<summary>💡 補充：如果暫時不想安裝 FontBase，如何直接安裝進 macOS ／ Windows 系統？</summary>

1. **macOS**：選取 `.ttf` 或 `.otf` 字型檔，按兩下打開「字體簿（Font Book）」點擊右下角 **「安裝」**，或直接把字型檔拖進字體簿清單。
2. **Windows**：在檔案總管全選所有 `.ttf` 或 `.otf` 字型檔 → 按滑鼠右鍵 → 點選 **「安裝」**（或拖進「設定 → 個人化 → 字型」）。
3. **確認字型**：若 Figma 桌面版尚未顯示新字型，請重新啟動。若 Pencil 找不到字型，可直接將字型檔匯入目前文件。

</details>

---

[⬅️ 上一章｜下載字型包](./課程字型資源包/README.md) ｜ [🏠 回章節目錄](./README.md) ｜ [下一章｜從 FontBase 到 Google Stitch ➔](./04_從FontBase到GoogleStitch.md)
