# 第三章｜安裝 FontBase 與試排

[課程教材](../../README.md) › [定義風格](../README.md) › [網頁中英文字型與圖示指南](./README.md) › **第三章**（共八章）

## 1. 安裝並加入基本包

先將第二章下載的 `01_TC_Core.zip` 完整解壓縮到「文件」中的「課程字型」資料夾。

![將 01_TC_Core.zip 解壓縮，選取包含三套字型的 01_TC_Core 資料夾加入 FontBase。](./images/unzip-folder.svg)

1. 在 [FontBase 官網](https://fontba.se/) 選擇適合自己電腦的版本，下載安裝程式，依畫面指示安裝並開啟。
2. 點選新增（`Add`），選擇監控資料夾（`Watched folder`），指定解壓縮後的 `01_TC_Core`。
3. 從左側資料夾（`FOLDERS`）開啟基本包。監控模式直接讀取原始檔，之後新增字型也會同步。若找不到字型，先確認選到的是解壓縮後的資料夾。

## 2. 用同一句話試排

在預覽欄輸入「週末書店」，搜尋 `Noto Serif TC` 與 `Noto Sans TC`。先固定字級和字重，比較「書」的橫畫與直畫，再決定哪套放標題。

![黑體與明體的筆畫比較](./images/bookshop-type.svg)

## 3. 收藏與啟用

![監控資料夾指定檔案位置，收藏集用來分類，啟用後支援本機字型的軟體才能使用。](./images/fontbase-actions.svg)

1. 在收藏集（`COLLECTIONS`）建立「週末書店」，把兩套字型加入。收藏集用來分類，不會移動檔案。
2. 點字型名稱旁的空心圓圈，確認亮起綠點。到已啟用清單（`Active`）核對兩套字型。使用本機字型時讓 FontBase 保持開啟。
3. 點進字型，在詳細資料（`Details`）核對家族名稱，再從樣式（`Styles`）確認粗體與標準體。若可變字型只顯示一個檔案，保留家族名稱，下一步再指定數字字重。

**帶到下一章**　記下「標題 Noto Serif TC 700、內文 Noto Sans TC 400」。不要把檔名中的 `VariableFont_wght.ttf` 抄進提示詞。

[FontBase 官方匯入說明](https://fontba.se/learn/adding-fonts)

<details>
<summary>常見問題：收藏、匯入與啟用有什麼不同？</summary>

- **收藏**只做分類。把字型加進收藏集，不代表已經啟用。
- **一般匯入**預設會複製檔案到 FontBase 的根目錄（Root Folder）。**監控資料夾**直接使用原始檔案，移動前要先檢查路徑。
- **啟用**讓支援本機字型的軟體讀取字型。若重開機後找不到，先確認 FontBase 已開啟、監控路徑有效，再檢查綠點。

</details>

<details>
<summary>💡 補充：如果暫時不想安裝 FontBase，如何直接安裝進 macOS ／ Windows 系統？</summary>

1. **macOS**：選取 `.ttf` 或 `.otf` 字型檔，按兩下打開「字體簿（Font Book）」點擊右下角 **「安裝」**，或直接把字型檔拖進字體簿清單。
2. **Windows**：在檔案總管全選所有 `.ttf` 或 `.otf` 字型檔 → 按滑鼠右鍵 → 點選 **「安裝」**（或拖進「設定 → 個人化 → 字型」）。
3. **確認字型**：若 Figma 桌面版尚未顯示新字型，請重新啟動。若 Pencil 找不到字型，可直接將字型檔匯入目前文件。

</details>

---

[⬅️ 上一章｜下載字型包](./課程字型資源包/README.md) ｜ [🏠 回章節目錄](./README.md) ｜ [下一章｜從 FontBase 到 Google Stitch ➔](./04_從FontBase到GoogleStitch.md)
