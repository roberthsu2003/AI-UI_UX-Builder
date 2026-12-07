# 05. 修改 Component（共用元件）：按鈕、卡片、表單與圖示一致化

> 按鈕、卡片、表單輸入框與標籤徽章，是全站重複出現的「共用零件（Components）」。如果第一頁按鈕圓角 8px、第二頁變膠囊形，或者卡片有時有陰影有時沒陰影，整個網站就會顯得像拼裝車。這一章教你統一精修共用 Component，並寫回 `DESIGN.md`。

---

## 核心判斷原則

1. **只改共用 Component，不動頁面排版**：調整按鈕高度、卡片邊框、Hover 動畫或輸入框樣式時，針對共用 class（如 `.btn-primary`、`.card`、`.input`）修改，讓全站所有同類元件一次到位。
2. **分清主要按鈕、次要按鈕與文字連結**：一個畫面最多一顆實心主色按鈕（Primary CTA），其他動作降階為線框（Outline）或純文字連結，才不會讓使用者不知道該點哪裡。
3. **移除廉價 Emoji，改用統一向量圖示**：如果 AI 在按鈕、導覽列或卡片裡放了 🔍、📅、✨ 之類的 Emoji，統一換成 Google Material Symbols（Outlined）並設定統一大小與對齊。
4. **改完共用元件，一定要回寫 `DESIGN.md` 的 `components`**：確保之後新增的任何頁面都自動繼承這個定稿元件。

---

## ❌ 容易改壞 vs ✅ 精準改對

| ❌ 容易改壞的寫法 | 會發生什麼事 | ✅ 精準改對的寫法 |
| :--- | :--- | :--- |
| 「把按鈕改好看一點，加點高級質感。」 | AI 可能加上紫藍漸層或發光陰影，破壞原本設定的極簡或編輯風格。 | 「只修改全站 `.btn-primary` 元件：高度 `48px`、左右內距 `24px`、圓角 `8px`、hover 背景變為 `primary-hover` 並加上 `150ms` 過渡，不加陰影或漸層。」 |
| 「卡片看起來太笨重了。」 | AI 把整個三欄卡片刪成純文字清單。 | 「只調整 `.card` 共用元件樣式：移除厚重 `box-shadow`，改用 `1px solid var(--color-border)` 細框線，內距改為 `24px`，hover 時只把邊框加深，版面欄數不變。」 |
| 「表單輸入框和按鈕看起來不像同一家做的。」 | AI 重寫整個聯絡表單欄位。 | 「統一 `.input` 與 `.btn-primary` 的圓角與高度：`.input` 高度改為 `48px`、圓角 `8px`、邊框 `1px solid var(--color-border)`、focus 時改為 `primary` 邊框。」 |

---

## 📋 可直接複製的局部修改 Prompt

### 範本 A：精修按鈕與卡片 Component（並同步回寫 `DESIGN.md`）

```text
請只調整全站的共用元件樣式，不要修改任何頁面文案與區塊排列：
1. 【主要按鈕 .btn-primary】高度固定 48px、左右 padding 24px、圓角 8px、字重 600，hover 時平滑切換成 primary-hover（150ms）。
2. 【次要按鈕 .btn-secondary】改為透明底、1px solid primary 框線與 primary 文字，相同高度與圓角。
3. 【卡片 .card】取消原有陰影，改用 1px solid var(--color-border) 細邊框與 16px 圓角，內部 padding 24px；卡片內圖示若為 Emoji，請全部改為 Google Material Symbols（Outlined）。

修改完成後，同步更新 DESIGN.md 的 components 與 ## Components（並在 Changelog 記錄）。
```

### 範本 B：精修表單輸入框與驗證提示狀態

```text
請只調整頁面上表單 Component（input / textarea / 錯誤提示），其餘區塊不動：
- 輸入框高度至少 48px、圓角 8px、內距 12px 16px。
- 取得焦點（:focus-visible）時加上明確的 2px primary 外框，不可完全拿掉 focus 樣式。
- 錯誤狀態（.input-error）除了紅色邊框，下方必須同時顯示含圖示的明確錯誤文字說明（不可只靠顏色區分）。
```

---

## 改完檢查清單

- [ ] 全站所有同類型按鈕、卡片、輸入框在每一頁看起來完全一致。
- [ ] 所有互動元件（按鈕、連結、表單）在滑鼠移上（hover）與鍵盤聚焦（focus）時都有清楚回饋。
- [ ] 畫面上已經沒有突兀的 Emoji 充當介面圖示。
- [ ] 已將新的元件規格同步更新進 `DESIGN.md` 的 `components` 區塊與 `## Changelog`。

---

[下一章：06. 修改 Navigation（導覽列） →](./06_修改Navigation導覽列.md)
