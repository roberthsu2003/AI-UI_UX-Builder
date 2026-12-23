# 用 pen.dev 做出網頁原型

這門課分成三部分：先把工具設定好，再學會請人工智慧（AI）做設計，最後自己動手操作。

## 第一部　認識與設定 pen.dev

安裝 pen.dev 桌面版，再連上 Antigravity。看到 AI 成功修改登入頁標題，就可以進入第二部。

| 章節 | 你會完成的練習 | 練習檔 |
| --- | --- | --- |
| [01　認識 pen.dev](./01_認識pen.dev/README.md) | 手動改按鈕，再請 Antigravity 修改登入頁標題 | [下載 01](https://github.com/roberthsu2003/AI-UI_UX-Builder/raw/refs/heads/main/課程教材/用AI做出原型/pen_dev實戰與AI設計畫布/01_認識pen.dev/files/ch01.zip) |
| 　├　[安裝與開檔](./01_認識pen.dev/01_安裝與開檔.md) | 安裝應用程式，開啟練習檔並存到自己的電腦 |  |
| 　├　[連線與驗證](./01_認識pen.dev/02_連線與驗證.md) | 讓 Antigravity 連上 pen.dev，確認能修改設計稿 |  |
| 　└　[免費額度](./01_認識pen.dev/03_免費額度.md) | 看懂免費天數與模型用量 |  |

## 第二部　用提示詞（Prompt）請 AI 做設計

在畫布上選取，再告訴代理（Agent）要改成什麼。第 02 章用「晨光咖啡」認識變數與元件，第 03 章起完成「山城小旅行」首頁，請依序學習。

每章都有練習檔，沒做完前一章也能從中間開始。第 03～05 章的下載檔另附「參考成果」，第 02 章的完成檔在章節頁下載。

| 章節 | 練習重點 | 你會完成的練習 | 練習檔 |
| --- | --- | --- | --- |
| [02　為什麼需要設計庫（Library）？](./02_為什麼需要設計庫/README.md) | 看懂共用 | 請 AI 修改晨光咖啡的變數與元件，確認三個畫面一起更新 | [下載 02](https://github.com/roberthsu2003/AI-UI_UX-Builder/raw/refs/heads/main/課程教材/用AI做出原型/pen_dev實戰與AI設計畫布/02_為什麼需要設計庫/files/cafe.zip) |
| [03　把 DESIGN.md 變成設計庫](./03_套用自己的設計系統/README.md) | 產生設計庫 | 把 `DESIGN.md` 變成設計庫，選取後請 AI 修改，再重建 Stitch 首頁 | [下載 03](https://github.com/roberthsu2003/AI-UI_UX-Builder/raw/refs/heads/main/課程教材/用AI做出原型/pen_dev實戰與AI設計畫布/03_套用自己的設計系統/files/ch03.zip) |
| [04　中英文字型與圖示](./04_中英文字型與圖示/README.md) | 修正文字與圖示 | 修正設計稿裡跑掉的中英文字型與圖示 | [下載 04](https://github.com/roberthsu2003/AI-UI_UX-Builder/raw/refs/heads/main/課程教材/用AI做出原型/pen_dev實戰與AI設計畫布/04_中英文字型與圖示/files/ch04.zip) |
| [05　用 AI 修改元件與版面](./05_用AI修改元件與版面/README.md) | 修改結構 | 修改元件、新增元件，調整首頁的部分版面 | [下載 05](https://github.com/roberthsu2003/AI-UI_UX-Builder/raw/refs/heads/main/課程教材/用AI做出原型/pen_dev實戰與AI設計畫布/05_用AI修改元件與版面/files/ch05.zip) |
| [06　預覽與輸出 HTML](./06_預覽與輸出HTML/README.md) | 輸出網頁 | 請 AI 輸出山城首頁，再用晨光咖啡驗證三頁共用樣式 | [下載 06](https://github.com/roberthsu2003/AI-UI_UX-Builder/raw/refs/heads/main/課程教材/用AI做出原型/pen_dev實戰與AI設計畫布/06_預覽與輸出HTML/files/ch06.zip) |

> **變數一律用中文命名。** 建立「品牌主色」時直接輸入中文，看到 `$品牌主色` 就表示引用它。參考 [查詢與引用變數](./02_為什麼需要設計庫/01_共用原理.md#本篇小字典)。

## 第三部　手動實作：LearnHub 專案

自己動手操作 pen.dev，完成「LearnHub 線上課程平台」的活動頁。B1～B4 以手動操作為主，B5 的生圖和 B6 的網頁輸出會請 AI 協助。

- **想完整練習**：從 B1 做到 B6。B3 開始請沿用自己的檔案，一路另存到 B6。
- **想查某個操作**：直接看對應章節。版面看 B1，元件看 B2、B3，變數與深淺色看 B4，填色與圖片看 B5。

**[下載六章示範檔及參考網站](./LearnHub_課堂範例.zip)**。先用示範檔觀察變化，再依步驟建立自己的專案。

| 章節 | 你會完成的練習 | 示範檔 |
| --- | --- | --- |
| [B1　彈性排版（Flex Layout）](./B1_Flex自動排版_RWD的核心/README.md) | 調整手機、平板與桌機的間距和排列方向 | [下載 B1](./B1_Flex自動排版_RWD的核心/examples/B1_示範.pen) |
| [B2　元件、實例與變體](./B2_元件實例與變體/README.md) | 修改共用按鈕，觀察各處如何同步更新 | [下載 B2](./B2_元件實例與變體/examples/B2_示範.pen) |
| [B3　網頁元件庫實戰](./B3_網頁元件庫實戰/README.md) | 組合出 LearnHub 活動頁 | [下載 B3](./B3_網頁元件庫實戰/examples/B3_示範.pen) |
| [B4　變數與主題](./B4_變數與主題_深淺色與RWD斷點/README.md) | 切換深淺色，調整不同螢幕的字級 | [下載 B4](./B4_變數與主題_深淺色與RWD斷點/examples/B4_示範.pen) |
| [B5　填色、特效與 AI 生圖](./B5_填色特效與AI生圖/README.md) | 替頁面加入漸層、陰影與圖片 | [下載 B5](./B5_填色特效與AI生圖/examples/B5_示範.pen) |
| [B6　從設計稿到 RWD 網頁程式碼](./B6_從設計稿到RWD網頁程式碼/README.md) | 讓代理把 LearnHub 元件、主題與斷點轉成共用樣式，驗收不同寬度 | [下載 B6](./B6_從設計稿到RWD網頁程式碼/examples/B6_示範.pen) |
