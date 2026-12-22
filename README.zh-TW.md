# Bluff Master · 吹水王

[![Support me on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/incensestudio)

[English](README.md) · **繁體中文**

**即開即玩：** https://9upper.incensestudio852.workers.dev

支援 **3 至 10 位玩家** 的即時多人吹水派對遊戲 —— **毋須註冊**、唔使裝 App，每人用自己手機加入同一房間！後端採用 **Cloudflare Workers + Durable Objects（SQLite + WebSocket Hibernation）**，前端採 **Neon Ice-Room（霓虹吹水局）** 風格及漸進式介面設計。

## 流程預覽

<p align="center">
  <img src="docs/lobby-zh.png" width="160" alt="大廳：房號、分享按鈕、3位玩家及設定面板">
  <img src="docs/role-zh.png" width="160" alt="01 秘密角色：翻開全像老實人身份卡">
  <img src="docs/reading-zh.png" width="160" alt="02 限時讀題：倒數、題目、方向標籤及老實人卡背真相">
  <img src="docs/discussion-zh.png" width="160" alt="03 討論階段：圓形「夠啦」按鈕">
  <img src="docs/reveal-zh.png" width="160" alt="05 揭曉答案、身份及計分榜">
</p>

## 一個回合的流程

**Prep · 建立房間與邀請**
- 房主打開網站輸入暱稱，建立房間後獲得 4 位房號（例如 `K7M4`）。
- 透過「分享」連結、複製連結、點按房號複製，或內建 **QR Code** 邀請同枱朋友。
- 其他玩家直接撳連結（`/r/房號`）或去主頁展開「輸入房號加入」即可入房。

**01 · 秘密分配角色**
- 伺服器秘密分配 **1 位答題者**、**1 位老實人**，其餘全員為 **吹水王**（答題者會公平輪替）。
- 每位玩家只在自己手機上翻開自己的全像身份卡。

**02 · 抽題與限時讀題**
- 答題者從內建 **103 題雙語題庫** 抽題（可選擇「換題」）。
- 所有人（包括吹水王）都會睇到題目詞彙及難度對應嘅方向標籤。
- **只有老實人** 可以睇到卡背真實簡介；吹水王會有外觀相同嘅「吹水錦囊」卡背，避免望螢幕撞破身份。
- 伺服器同步倒數（**60s / 90s / 120s / 自訂 15–300 秒**），時間到自動進入討論。

**03 · 討論與「夠啦」卡**
- 圍枱輪流解釋題目意思。
- 討論期間，答題者可撳下一次 **不可撤回嘅「夠啦」按鈕**，被點名嘅玩家會即時彈出霓虹警示並必須停止發言。

**04 · 最終裁決**
- 答題者選擇一位 **其他玩家**（不能選擇自己）。

**05 · 公布答案與計分**
- 伺服器揭曉正確答案、真實分類標籤與所有人身份並自動計分：
  - 估中 **老實人**：答題者 **+1 分**、老實人 **+1 分**。
  - 估中 **吹水王**：該名吹水王 **+1 分**。
- 由房主開始下一回合或返回大廳。

## 提示與閱讀時長

| 提示 | 公開標籤 |
| --- | --- |
| 1 真 | 1 個真提示 |
| 1真 2假 | 1 個真提示 + 2 個假提示（隨機洗牌） |
| 無提示 | 完全無提示 |

閱讀時長：`60s`、`90s`、`120s` 或自訂（`15–300` 秒）。

## 本地開發

```bash
git clone https://github.com/incensestudio852/9upper.git
cd 9upper
npm install
npm run dev
```

檢查與測試：

```bash
npm run typecheck
npm test
```

## 部署到 Cloudflare Workers

```bash
npm run deploy
```

`wrangler.jsonc` 已設定 Durable Object SQLite 儲存（`GameRoom`）、WebSocket Hibernation 及 6 小時閒置房間自動清理。

## 支持開發

覺得好玩？歡迎請我飲杯咖啡：

[![Support me on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/incensestudio)

## 授權

MIT，詳見 [LICENSE](LICENSE)。
