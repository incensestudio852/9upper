(function () {
  const STRINGS = {
    zh: {
      "brand.sub": "吹水王",
      "stamp.word": "夠啦!",
      "lang.toggle": "EN",
      "common.cancel": "取消",
      "common.confirm": "確定",
      "common.you": "你",
      "common.leave": "離開",
      "common.reconnecting": "重新連線中…",
      "common.connected": "已連線",

      "landing.titleZh": "吹水王",
      "landing.namePlaceholder": "你的暱稱",
      "landing.createBtn": "建立房間",
      "landing.joinToggle": "輸入房號加入",
      "landing.codePlaceholder": "房號",

      "invite.players": "{count}/{max}",
      "invite.joinBtn": "加入",
      "invite.notFound": "找不到房間 {code}",
      "invite.full": "房間已滿",
      "invite.backHome": "返主頁",
      "invite.midRound": "回合進行中，下局入場",

      "lobby.shareBtn": "分享",
      "lobby.copyLink": "連結",
      "lobby.qrBtn": "QR",
      "lobby.qrTitle": "掃描入房 · {code}",
      "lobby.copiedLink": "已複製連結",
      "lobby.copiedCode": "已複製房號 {code}",
      "lobby.shareTitle": "Bluff Master · 吹水王",
      "lobby.shareText": "入房一齊玩（{code}）",
      "lobby.diff1Short": "1真",
      "lobby.diff2Short": "1真2假",
      "lobby.diff3Short": "無提示",
      "lobby.diff1": "1 真",
      "lobby.diff2": "1真 2假",
      "lobby.diff3": "無提示",
      "lobby.hintsLabel": "提示",
      "lobby.timerLabel": "閱讀時長",
      "lobby.timerCustom": "自訂",
      "lobby.customPlaceholder": "15–300秒",
      "lobby.timerUnit": "{s}s",
      "kofi.prompt": "覺得好玩？支持開發",
      "kofi.link": "請飲咖啡 · Ko-fi",
      "lobby.startBtn": "開始",
      "lobby.waitHost": "等房主開始…",
      "lobby.kickConfirm": "移除「{name}」？",
      "lobby.leaveConfirm": "離開房間？",

      "role.guesser": "答題者",
      "role.truth": "老實人",
      "role.liar": "吹水王",
      "role.spectator": "旁觀",

      "p1.tapToFlip": "撳開睇身份",
      "p1.guesserDesc": "聽大家解釋，搵出老實人",
      "p1.truthDesc": "睇卡背真相，贏取信任",
      "p1.liarDesc": "憑題目標籤，一本正經吹水",
      "p1.ackBtn": "記住了",
      "p1.ackedBtn": "已確認",
      "p1.drawBtn": "抽題",
      "p1.waitGuesser": "等答題者抽題…",
      "p1.spectatorCopy": "下回合入場",

      "p2.noHints": "無提示",
      "p2.truthBackBtn": "睇卡背真相",
      "p2.liarBackBtn": "吹水錦囊",
      "p2.liarBackHint": "跟住標籤開頭，加生活例子，語氣越淡定越似真話。",
      "p2.liarNoHint": "無提示！大膽作故仔，眼神堅定。",
      "p2.rerollBtn": "換題",
      "p2.startDiscBtn": "開始討論",
      "p2.readyBtn": "準備好",
      "p2.readyDone": "已準備",

      "p3.enoughWord": "夠啦",
      "p3.enoughPick": "點名停口",
      "p3.enoughConfirm": "夠啦 {name}!",
      "p3.enoughUsed": "夠啦 → {name}",
      "p3.silencedTitle": "夠啦！請停口！",
      "p3.peekBtn": "卡背",
      "p3.hideBtn": "收起",
      "p3.enterPickBtn": "揀老實人",
      "p3.waitGuesser": "等答題者選擇…",

      "p4.guesserTitle": "邊個係老實人？",
      "p4.lockBtn": "鎖定：{name}",
      "p4.pickPrompt": "揀一位玩家",
      "p4.waitingTitle": "{name} 決定中…",

      "p5.truthFound": "搵到老實人！",
      "p5.bluffWon": "吹水大成功！",
      "p5.pickedBadge": "選中",
      "p5.enoughBadge": "夠啦",
      "p5.nextRoundBtn": "下一回合",
      "p5.backLobbyBtn": "大廳",
      "p5.waitHostNext": "等房主開下局…",
      "p5.kofiBtn": "請飲咖啡",
      "p5.kofiHide": "收起",

      "rules.title": "玩法 · 吹水王",
      "rules.1": "開房分享連結或 QR Code，3–10 人即時加入。",
      "rules.2": "秘密分配 1 答題者、1 老實人，其餘吹水王。",
      "rules.3": "全員睇題目與標籤；只有老實人睇到卡背真相。",
      "rules.4": "討論期間答題者可打一次不可撤回嘅「夠啦」卡停口。",
      "rules.5": "估中老實人：答題者＋老實人各 +1；估中吹水王：該人 +1。",

      "err.INVALID_NAME": "請輸入暱稱",
      "err.ROOM_FULL": "房間已滿",
      "err.ROOM_NOT_FOUND": "找不到房間",
      "err.INVALID_ROOM_CODE": "房號格式唔啱",
      "err.INVALID_TIMER": "閱讀時長須為 15 至 300 秒",
      "err.NOT_ENOUGH_PLAYERS": "至少需要 3 人",
      "err.ENOUGH_ALREADY_USED": "「夠啦」已使用",
      "err.CANNOT_PICK_SELF": "唔可以揀自己",
      "err.KICKED": "已被移出房間"
    },

    en: {
      "brand.sub": "吹水王",
      "stamp.word": "ENOUGH",
      "lang.toggle": "中文",
      "common.cancel": "Cancel",
      "common.confirm": "Confirm",
      "common.you": "You",
      "common.leave": "Leave",
      "common.reconnecting": "Reconnecting…",
      "common.connected": "Connected",

      "landing.titleZh": "吹水王",
      "landing.namePlaceholder": "Nickname",
      "landing.createBtn": "Create Room",
      "landing.joinToggle": "Join Room",
      "landing.codePlaceholder": "CODE",

      "invite.players": "{count}/{max}",
      "invite.joinBtn": "Join",
      "invite.notFound": "Room {code} not found",
      "invite.full": "Room is full",
      "invite.backHome": "Home",
      "invite.midRound": "Round live — you'll join next",

      "lobby.shareBtn": "Share",
      "lobby.copyLink": "Link",
      "lobby.qrBtn": "QR",
      "lobby.qrTitle": "Scan · {code}",
      "lobby.copiedLink": "Link copied",
      "lobby.copiedCode": "Copied {code}",
      "lobby.shareTitle": "Bluff Master",
      "lobby.shareText": "Join my room ({code})",
      "lobby.diff1Short": "1 True",
      "lobby.diff2Short": "1+2",
      "lobby.diff3Short": "No Hints",
      "lobby.diff1": "1 True",
      "lobby.diff2": "1 True + 2",
      "lobby.diff3": "No Hints",
      "lobby.hintsLabel": "Hints",
      "lobby.timerLabel": "Read Time",
      "lobby.timerCustom": "Custom",
      "lobby.customPlaceholder": "15–300s",
      "lobby.timerUnit": "{s}s",
      "kofi.prompt": "Having fun? Support dev",
      "kofi.link": "Support on Ko-fi",
      "lobby.startBtn": "Start",
      "lobby.waitHost": "Waiting for host…",
      "lobby.kickConfirm": "Remove {name}?",
      "lobby.leaveConfirm": "Leave room?",

      "role.guesser": "Guesser",
      "role.truth": "Truth-teller",
      "role.liar": "Bluffer",
      "role.spectator": "Spectator",

      "p1.tapToFlip": "Tap to Reveal",
      "p1.guesserDesc": "Listen and spot the Truth-teller",
      "p1.truthDesc": "Read the real card back and win trust",
      "p1.liarDesc": "Invent a convincing bluff from the tags",
      "p1.ackBtn": "Ready",
      "p1.ackedBtn": "Confirmed",
      "p1.drawBtn": "Draw",
      "p1.waitGuesser": "Waiting to draw…",
      "p1.spectatorCopy": "You're in next round",

      "p2.noHints": "No hints",
      "p2.truthBackBtn": "Card Back",
      "p2.liarBackBtn": "Bluff Cue",
      "p2.liarBackHint": "Start from a tag, add real-life detail, keep a calm voice.",
      "p2.liarNoHint": "No hints! Riff boldly and stay deadpan.",
      "p2.rerollBtn": "Reroll",
      "p2.startDiscBtn": "Discuss",
      "p2.readyBtn": "Ready",
      "p2.readyDone": "Ready",

      "p3.enoughWord": "ENOUGH",
      "p3.enoughPick": "Silence who?",
      "p3.enoughConfirm": "Silence {name}!",
      "p3.enoughUsed": "ENOUGH → {name}",
      "p3.silencedTitle": "SILENCED!",
      "p3.peekBtn": "Card",
      "p3.hideBtn": "Hide",
      "p3.enterPickBtn": "Pick Now",
      "p3.waitGuesser": "Waiting for pick…",

      "p4.guesserTitle": "Who told the truth?",
      "p4.lockBtn": "Lock In: {name}",
      "p4.pickPrompt": "Select a player",
      "p4.waitingTitle": "{name} is deciding…",

      "p5.truthFound": "Truth Found!",
      "p5.bluffWon": "Bluff Won!",
      "p5.pickedBadge": "Picked",
      "p5.enoughBadge": "ENOUGH",
      "p5.nextRoundBtn": "Next Round",
      "p5.backLobbyBtn": "Lobby",
      "p5.waitHostNext": "Waiting for host…",
      "p5.kofiBtn": "Buy me a coffee",
      "p5.kofiHide": "Hide",

      "rules.title": "Rules · Bluff Master",
      "rules.1": "Create a room and share the link or QR (3–10 players).",
      "rules.2": "Server deals 1 Guesser, 1 Truth-teller, and Bluffers.",
      "rules.3": "Everyone sees the word & tags; only Truth-teller sees the real definition.",
      "rules.4": "Once per round, Guesser may slam ENOUGH to silence a speaker.",
      "rules.5": "Spot the Truth-teller: both +1. Pick a Bluffer: that Bluffer +1.",

      "err.INVALID_NAME": "Enter a nickname",
      "err.ROOM_FULL": "Room is full",
      "err.ROOM_NOT_FOUND": "Room not found",
      "err.INVALID_ROOM_CODE": "Invalid code",
      "err.INVALID_TIMER": "Read time must be 15–300s",
      "err.NOT_ENOUGH_PLAYERS": "Need 3 players",
      "err.ENOUGH_ALREADY_USED": "ENOUGH already used",
      "err.CANNOT_PICK_SELF": "Can't pick yourself",
      "err.KICKED": "Removed from room"
    }
  };

  const STORAGE_KEY = "bluffmaster-lang";
  let lang = "zh";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "zh") lang = saved;
  } catch {
    lang = "zh";
  }

  function t(key, vars) {
    const table = STRINGS[lang] || STRINGS.zh;
    let out = table[key];
    if (out === undefined) out = STRINGS.zh[key];
    if (out === undefined) out = key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        out = out.split("{" + k + "}").join(String(v));
      }
    }
    return out;
  }

  function pickLoc(obj) {
    if (!obj) return "";
    return obj[lang] || obj.zh || obj.en || "";
  }

  function getLang() {
    return lang;
  }

  function setLang(next) {
    lang = next === "en" ? "en" : "zh";
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore private mode
    }
    document.documentElement.lang = lang === "zh" ? "zh-HK" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    const btn = document.getElementById("lang-btn");
    if (btn) btn.textContent = t("lang.toggle");
  }

  function toggleLang() {
    setLang(lang === "zh" ? "en" : "zh");
  }

  window.I18N = { t, pickLoc, getLang, setLang, toggleLang };
})();
