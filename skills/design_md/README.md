# `/design_md` — 標準 DESIGN.md 產生與萃取技能

這個技能包會讓 AI 嚴格產出符合 **Google 官方雙層規格** 的設計規範檔（上層 YAML Tokens ＋ 下層固定順序英文 Markdown 章節），**預設依據設計風格名稱命名 `.md` 檔案**（如 `編輯雜誌風.md`、`極簡風.md`），讓你可以同時留存多套風格比稿、不互相覆蓋；並完整支援**四種建立情境**：只寫設計風格、上傳參考圖片（含大圖防抓錯規則）、上傳網站網址萃取，以及上傳網站內容後由 AI 建議適合的設計風格。

---

## 方式一：把這頁網址貼給 AI 直接安裝（最推薦）

把本頁網址複製下來，在 **Antigravity / Claude Code / Cursor** 裡貼給 AI：

```text
請幫我安裝這個網址裡的 design_md 技能：
https://github.com/roberthsu2003/AI-UI_UX-Builder/tree/main/skills/design_md

安裝需求：
1. 請抓取這個資料夾內的 SKILL.md 與 references/DESIGN_template.md。
2. 安裝到我的【全域（或目前專案）】skills/design_md/ 目錄，保留 references/ 子資料夾結構。
3. 安裝完成後告訴我實際存放路徑，以及怎麼用 /design_md 呼叫。
```

## 方式二：終端機一行指令安裝

如果有安裝 Node.js，也可以直接在終端機執行：

```bash
# 安裝為全域技能（所有專案都能用）
npx skills add roberthsu2003/AI-UI_UX-Builder --skill design_md -g

# 或只安裝在目前專案（去掉 -g）
npx skills add roberthsu2003/AI-UI_UX-Builder --skill design_md
```

---

## 技能包含的檔案

- [SKILL.md](./SKILL.md)：定義標準 `DESIGN.md` 雙層格式強制規則、四種輸入情境判斷流程與審核清單。
- [references/DESIGN_template.md](./references/DESIGN_template.md)：AI 產出時對照的標準範本（含繁體中文字型與 Token 引用規範）。

---

## 安裝後怎麼使用？

```text
# 1. 上傳網站內容（PRD / 文案），請 AI 分析並推薦適合的設計風格
/design_md 附上這份網站內容（PRD.md），請先分析定位並建議 3 個適合的設計風格，說明各自呈現效果，再讓我選擇產出對應風格的 .md 規範檔（例如 編輯雜誌風.md）。

# 2. 只寫設計風格，直接建立對應風格的規範檔（產出 編輯雜誌風.md）
/design_md 請以「編輯雜誌風」建立一套繁體中文標準設計規範。
```

更多圖片拆圖、網址萃取與團隊多原型比稿技巧，請參考課程單元〈[02. 建立專屬的 /design_md Skill 技能](../../課程教材/定義風格/建立自己的DESIGN_md/02_建立design_md專屬Skill技能.md)〉。
