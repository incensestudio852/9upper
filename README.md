# Bluff Master · 吹水王

[![Support me on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/incensestudio)

**English** · [繁體中文](README.zh-TW.md)

**Play live:** https://9upper.incensestudio852.workers.dev

A real-time multiplayer bluffing party game for **3 to 10 players** — no sign-up, no app install, everyone plays on their own phone. Built with **Cloudflare Workers + Durable Objects (SQLite + WebSocket Hibernation)** in a Neon Ice-Room UI with progressive disclosure and custom inline SVG icons.

## Visual walkthrough

<p align="center">
  <img src="docs/lobby-en.png" width="160" alt="Lobby with room code, share buttons, 3 players, and settings">
  <img src="docs/role-en.png" width="160" alt="01 Secret role holographic card flipped to Truth-teller">
  <img src="docs/reading-en.png" width="160" alt="02 Timed reading with word, category tags, and Truth-teller card back">
  <img src="docs/discussion-en.png" width="160" alt="03 Discussion screen with circular ENOUGH buzzer">
  <img src="docs/reveal-en.png" width="160" alt="05 Reveal answer, role badges, and updated scoreboard">
</p>

## How a round works

**Prep · Create & Share**
- One player opens the site, enters a nickname, and creates a room with a 4-character room code (e.g. `K7M4`).
- Share the invite link (`/r/CODE`) via the native Share sheet, Copy Link, Copy Code, or scan the built-in **QR Code**.
- Friends join directly from the link or by entering the 4-character code on the homepage.

**01 · Secret Role Dealing**
- The server deals **1 Guesser**, **1 Truth-teller**, and the rest as **Bluffers** (with fair Guesser rotation across rounds).
- Each player sees only their own holographic role card on their own device.

**02 · Draw & Timed Reading**
- The Guesser draws a question from the built-in **103-card bilingual deck**.
- Everyone (including Bluffers) sees the word and category tags according to the chosen difficulty.
- **Only the Truth-teller** sees the real definition on the card back. Bluffers get a matching tip drawer so screen behavior stays indistinguishable.
- Synchronized server-time countdown (**60s / 90s / 120s / custom 15–300s**) auto-advances to discussion.

**03 · Discussion & the `ENOUGH`（「夠啦」）Buzzer**
- Discuss the word round the table.
- Once per round, the Guesser may slam the **irrevocable `ENOUGH` buzzer** on any speaker — that player is stamped and must stop speaking immediately.

**04 · Final Verdict**
- The Guesser picks **one other player** (cannot pick themselves).

**05 · Reveal & Scoring**
- The server reveals the real answer, true category hint, and everyone's role:
  - Picked the **Truth-teller**: Guesser **+1** and Truth-teller **+1**.
  - Picked a **Bluffer**: that Bluffer **+1**.
- The host starts the next round or returns to the lobby.

## Hints & reading timer

| Hints (`提示`) | Public tags |
| --- | --- |
| 1 True | 1 true category hint |
| 1 True + 2 | 1 true hint + 2 decoy hints (shuffled) |
| No Hints | Zero hints |

Reading time (`閱讀時長`): `60s`, `90s`, `120s`, or custom (`15–300s`).

## Local development

```bash
git clone https://github.com/incensestudio852/9upper.git
cd 9upper
npm install
npm run dev
```

Checks:

```bash
npm run typecheck
npm test
```

## Deploy to Cloudflare Workers

```bash
npm run deploy
```

Durable Object SQLite storage (`GameRoom`) is configured in `wrangler.jsonc` with automatic WebSocket hibernation and idle room cleanup after 6 hours.

## Support

Free forever. If your table had a good night:

[![Support me on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/incensestudio)

## License

MIT, see [LICENSE](LICENSE).
