---
version: alpha
name: 夜貓電競館
description: 台北的電競網咖訂座網站。深色、科技感、節奏快，讓喜歡組隊的學生一進來就想揪朋友。
colors:
  primary: "#22D3EE"
  primary-hover: "#67E8F9"
  on-primary: "#0B0F17"
  accent: "#F472B6"
  on-accent: "#0B0F17"
  surface: "#0B0F17"
  surface-card: "#151B26"
  text: "#F1F5F9"
  text-muted: "#94A3B8"
  border: "#263041"
  danger: "#F87171"
typography:
  display:
    fontFamily: Noto Sans TC
    fontSize: 64px
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: -1px
  headline:
    fontFamily: Noto Sans TC
    fontSize: 36px
    fontWeight: 800
    lineHeight: 1.2
  title:
    fontFamily: Noto Sans TC
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: Noto Sans TC
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 1px
rounded:
  sm: 4px
  md: 8px
  lg: 12px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 80px
motion:
  quick:
    duration: 120ms
    timingFunction: ease-out
  glow:
    duration: 240ms
    timingFunction: ease-in-out
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  badge-live:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 6px
  room-card:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: 24px
  room-card-meta:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.text-muted}"
    typography: "{typography.label}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
---

# 夜貓電競館 設計規範

## Overview

給 18–25 歲、喜歡和朋友組隊打遊戲的學生。畫面像走進電競館：深色環境、螢光線條、資訊一目了然。每一頁最主要的行動是「線上訂座」。

## Colors

- **深色 surface** 是頁面底色，卡片用略亮的 surface-card 區分層次，不靠陰影。
- **螢光青 primary** 只用在主要按鈕、選取狀態與重要數字。
- **桃紅 accent** 只用在「直播中」「本週賽事」這類即時標籤，一個畫面最多兩處。
- 次要文字用 text-muted，在深色底上仍保有足夠對比。

## Typography

- 標題用粗重的 Noto Sans TC（800–900），營造力量感。
- 標籤、時間、座位編號用等寬字 JetBrains Mono，帶出電競介面的感覺。
- 手機版：display 改為 36px、headline 改為 26px。

## Layout

- 桌機版內容最大寬度 1280px；包廂方案三欄、手機單欄。
- 區塊間距使用 section（80px），手機版減半。

## Elevation & Depth

- 不使用陰影。層次靠 surface 與 surface-card 的明暗差，以及 1px 的 border。
- 選取或 hover 時，用 primary 色的細外框呈現「發光」效果。

## Shapes

- 小圓角（sm、md），保持俐落的科技感，不用膠囊形按鈕。

## Motion & Micro-interaction

- 按鈕 hover 用 quick；卡片外框發光用 glow。
- 避免閃爍動畫，對光敏感的使用者會不舒服。

## Voice & Content Strategy

- 語氣直接、有活力：「揪團開打」，而不是「歡迎蒞臨本館」。
- 每個包廂方案都寫出：人數、設備規格、每小時價格。

## Components

- **主要按鈕** → `button-primary`、`button-primary-hover`
- **即時標籤** → `badge-live`
- **包廂卡片** → `room-card`、`room-card-meta`
- **分隔線** → `divider`

## Do's and Don'ts

- Do：深色底上的文字一律用 text 或 text-muted，確保對比。
- Do：價格與剩餘座位用 primary 色強調。
- Don't：不要同時出現超過兩種螢光色。
- Don't：不要用大面積的漸層背景，會讓文字難以閱讀。
