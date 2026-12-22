import { describe, expect, it } from "vitest";
import {
  GameError,
  MAX_PLAYERS,
  ackRole,
  addOrReconnectPlayer,
  buildPublicHints,
  createRoomState,
  drawTopicForRound,
  enterDiscussion,
  enterPicking,
  generateRoomCode,
  isValidRoomCode,
  kickPlayer,
  leavePlayer,
  normalizeRoomCode,
  playEnoughCard,
  projectStateForPlayer,
  startNewRound,
  submitPick,
  updateSettings
} from "../src/game-logic";
import { DECK_SIZE, QUIZ_DECK } from "../src/quiz-data";
import type { RoomState } from "../src/types";

function seededRng(seed = 42): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

function makeRoomWithPlayers(count: number, now = 1000): RoomState {
  const room = createRoomState("K7M4", "Host", "p1", "tok-1", now);
  for (let i = 2; i <= count; i++) {
    addOrReconnectPlayer(
      room,
      `Player ${i}`,
      undefined,
      undefined,
      () => `p${i}`,
      () => `tok-${i}`,
      now + i
    );
  }
  return room;
}

describe("9upper question bank integrity", () => {
  it("preserves all 103 bilingual questions with zero empty fields", () => {
    expect(DECK_SIZE).toBe(103);
    expect(QUIZ_DECK).toHaveLength(103);
    for (const q of QUIZ_DECK) {
      expect(q.word.zh.trim().length).toBeGreaterThan(0);
      expect(q.word.en.trim().length).toBeGreaterThan(0);
      expect(q.realHint.zh.trim().length).toBeGreaterThan(0);
      expect(q.realHint.en.trim().length).toBeGreaterThan(0);
      expect(q.fakeHints).toHaveLength(2);
      expect(q.fakeHints[0].zh.trim().length).toBeGreaterThan(0);
      expect(q.fakeHints[0].en.trim().length).toBeGreaterThan(0);
      expect(q.fakeHints[1].zh.trim().length).toBeGreaterThan(0);
      expect(q.fakeHints[1].en.trim().length).toBeGreaterThan(0);
      expect(q.desc.zh.trim().length).toBeGreaterThan(0);
      expect(q.desc.en.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("room codes and capacity", () => {
  it("generates unambiguous 4-character codes and normalizes input", () => {
    const code = generateRoomCode(seededRng(7));
    expect(isValidRoomCode(code)).toBe(true);
    expect(normalizeRoomCode("k7-m4!")).toBe("K7M4");
    expect(isValidRoomCode("0O1I")).toBe(false);
  });

  it("enforces max 10 players and supports reconnect with token", () => {
    const room = makeRoomWithPlayers(MAX_PLAYERS);
    expect(() =>
      addOrReconnectPlayer(room, "Extra", undefined, undefined, () => "p11", () => "tok-11")
    ).toThrow(GameError);

    const recon = addOrReconnectPlayer(room, "HostRenamed", "p1", "tok-1", () => "x", () => "y");
    expect(recon.reconnected).toBe(true);
    expect(recon.player.id).toBe("p1");
    expect(recon.player.name).toBe("HostRenamed");
  });

  it("requires at least 3 players to start a round", () => {
    const room = makeRoomWithPlayers(2);
    expect(() => startNewRound(room, "p1")).toThrow(/at least 3/i);
  });
});

describe("difficulty hint generation", () => {
  const sample = QUIZ_DECK[0];
  it("handles levels 1, 2, and 3", () => {
    expect(buildPublicHints(sample.realHint, sample.fakeHints, 1)).toEqual([sample.realHint]);
    const lvl2 = buildPublicHints(sample.realHint, sample.fakeHints, 2, seededRng(1));
    expect(lvl2).toHaveLength(3);
    expect(lvl2.map((h) => h.zh)).toContain(sample.realHint.zh);
    expect(lvl2.map((h) => h.zh)).toContain(sample.fakeHints[0].zh);
    expect(lvl2.map((h) => h.zh)).toContain(sample.fakeHints[1].zh);
    expect(buildPublicHints(sample.realHint, sample.fakeHints, 3)).toEqual([]);
  });
});

describe("role dealing, secrecy projection, ENOUGH card, and scoring", () => {
  it("deals valid roles for 3..10 players and rotates guesser fairly", () => {
    for (let count = 3; count <= 10; count++) {
      const room = makeRoomWithPlayers(count);
      const seenGuessers = new Set<string>();
      const rng = seededRng(count * 99);
      for (let r = 0; r < count; r++) {
        startNewRound(room, "p1", 1000 + r, rng);
        const roles = Object.values(room.round!.roles);
        expect(roles.filter((x) => x === "guesser")).toHaveLength(1);
        expect(roles.filter((x) => x === "truth")).toHaveLength(1);
        expect(roles.filter((x) => x === "liar")).toHaveLength(count - 2);
        seenGuessers.add(room.round!.guesserId);
        // jump to reveal so next round can start
        drawTopicForRound(room, room.round!.guesserId, false, 2000 + r, rng);
        enterDiscussion(room, room.round!.guesserId, 3000 + r);
        enterPicking(room, room.round!.guesserId, 4000 + r);
        submitPick(room, room.round!.guesserId, room.round!.truthId, 5000 + r);
      }
      expect(seenGuessers.size).toBe(count);
    }
  });

  it("strictly hides tokens, roles, and card back description until allowed", () => {
    const room = makeRoomWithPlayers(4);
    startNewRound(room, "p1", 1000, seededRng(12));
    const guesserId = room.round!.guesserId;
    const truthId = room.round!.truthId;
    const liarId = room.round!.participantIds.find((id) => id !== guesserId && id !== truthId)!;

    // During roles: no topic, no guesserId leaked, no tokens
    for (const pid of room.round!.participantIds) {
      const view = projectStateForPlayer(room, pid, 1000);
      expect(JSON.stringify(view)).not.toContain("tok-");
      expect(view.topic).toBeNull();
      expect(view.reveal).toBeNull();
      expect(view.round?.guesserId).toBeNull();
    }

    // Add mid-round spectator
    addOrReconnectPlayer(room, "Late", undefined, undefined, () => "p5", () => "tok-5", 1500);

    // Draw topic -> reading
    drawTopicForRound(room, guesserId, false, 2000, seededRng(12));
    expect(projectStateForPlayer(room, truthId, 2000).topic?.desc).not.toBeNull();
    expect(projectStateForPlayer(room, guesserId, 2000).topic?.desc).toBeNull();
    expect(projectStateForPlayer(room, liarId, 2000).topic?.desc).toBeNull();
    expect(projectStateForPlayer(room, "p5", 2000).me.role).toBe("spectator");
    expect(projectStateForPlayer(room, "p5", 2000).topic?.desc).toBeNull();

    // Discussion & picking: still strictly secret
    enterDiscussion(room, guesserId, 3000);
    expect(projectStateForPlayer(room, guesserId, 3000).round?.guesserId).toBe(guesserId);
    expect(projectStateForPlayer(room, liarId, 3000).topic?.desc).toBeNull();
    expect(projectStateForPlayer(room, guesserId, 3000).topic?.desc).toBeNull();
    expect(projectStateForPlayer(room, truthId, 3000).topic?.desc).not.toBeNull();

    enterPicking(room, guesserId, 4000);
    expect(projectStateForPlayer(room, liarId, 4000).reveal).toBeNull();
    expect(projectStateForPlayer(room, guesserId, 4000).topic?.desc).toBeNull();

    // Reveal: everyone sees answer, realHint, and all roles
    submitPick(room, guesserId, truthId, 5000);
    const rv = projectStateForPlayer(room, liarId, 5000);
    expect(rv.topic?.desc).not.toBeNull();
    expect(rv.topic?.realHint).not.toBeNull();
    expect(rv.reveal?.truthId).toBe(truthId);
    expect(rv.reveal?.roles[liarId]).toBe("liar");
  });

  it("enforces irrevocable single-use ENOUGH card during discussion", () => {
    const room = makeRoomWithPlayers(4);
    startNewRound(room, "p1", 1000, seededRng(5));
    const guesserId = room.round!.guesserId;
    const truthId = room.round!.truthId;
    const liarId = room.round!.participantIds.find((id) => id !== guesserId && id !== truthId)!;

    // Cannot play in roles, ackRole works in roles
    ackRole(room, guesserId, 1100);
    expect(room.round!.ackedRoleIds).toContain(guesserId);
    expect(() => playEnoughCard(room, guesserId, liarId)).toThrow(GameError);

    drawTopicForRound(room, guesserId, false, 2000, seededRng(5));
    expect(room.phase).toBe("reading");
  });

  it("validates ENOUGH rules and scoring for truth_found and bluff_won", () => {
    const room = makeRoomWithPlayers(4);
    updateSettings(room, "p1", { difficulty: 1, prepSeconds: 45 }, 500);
    startNewRound(room, "p1", 1000, seededRng(9));
    const g = room.round!.guesserId;
    const tr = room.round!.truthId;
    const liars = room.round!.participantIds.filter((id) => id !== g && id !== tr);

    drawTopicForRound(room, g, false, 2000, seededRng(9));
    // Reroll works during reading
    const q1 = room.round!.questionId;
    drawTopicForRound(room, g, true, 2500, seededRng(10));
    expect(room.round!.questionId).not.toBe(q1);

    // Non-guesser cannot start discussion
    expect(() => enterDiscussion(room, tr, 3000)).toThrow(GameError);
    enterDiscussion(room, g, 3000);

    // ENOUGH card validation
    expect(() => playEnoughCard(room, tr, liars[0], 3100)).toThrow(GameError);
    expect(() => playEnoughCard(room, g, g, 3100)).toThrow(GameError);
    playEnoughCard(room, g, liars[0], 3200);
    expect(room.round!.enoughTargetId).toBe(liars[0]);
    // Irrevocable: second call rejected
    expect(() => playEnoughCard(room, g, tr, 3300)).toThrow(/already been used/i);

    // Picking: cannot pick self or non-guesser
    enterPicking(room, g, 4000);
    expect(() => submitPick(room, g, g, 4100)).toThrow(/cannot pick themselves/i);
    expect(() => submitPick(room, tr, liars[0], 4100)).toThrow(GameError);

    // Pick bluffer -> only that bluffer gets +1
    submitPick(room, g, liars[0], 4200);
    expect(room.round!.outcome).toBe("bluff_won");
    expect(room.players.find((p) => p.id === liars[0])!.score).toBe(1);
    expect(room.players.find((p) => p.id === g)!.score).toBe(0);
    expect(room.players.find((p) => p.id === tr)!.score).toBe(0);

    // Round 2: pick truth-teller -> both guesser and truth-teller get +1
    startNewRound(room, "p1", 5000, seededRng(21));
    const g2 = room.round!.guesserId;
    const t2 = room.round!.truthId;
    drawTopicForRound(room, g2, false, 5100, seededRng(21));
    enterDiscussion(room, g2, 5200);
    enterPicking(room, g2, 5300);
    const prevG2 = room.players.find((p) => p.id === g2)!.score;
    const prevT2 = room.players.find((p) => p.id === t2)!.score;
    submitPick(room, g2, t2, 5400);
    expect(room.round!.outcome).toBe("truth_found");
    expect(room.players.find((p) => p.id === g2)!.score).toBe(prevG2 + 1);
    expect(room.players.find((p) => p.id === t2)!.score).toBe(prevT2 + 1);
  });

  it("validates custom reading timer bounds in updateSettings", () => {
    const room = makeRoomWithPlayers(4);
    for (const sec of [60, 90, 120, 30, 150, 300]) {
      updateSettings(room, "p1", { prepSeconds: sec }, 500);
      expect(room.prepSeconds).toBe(sec);
    }
    for (const bad of [10, 301, 60.5]) {
      expect(() => updateSettings(room, "p1", { prepSeconds: bad }, 500)).toThrow(GameError);
    }
  });

  it("promotes next player to host when host leaves and allows kicking in lobby", () => {
    const room = makeRoomWithPlayers(4);
    kickPlayer(room, "p1", "p4", 2000);
    expect(room.players).toHaveLength(3);

    const { removed, remainingCount } = leavePlayer(room, "p1", 3000);
    expect(removed).toBe(true);
    expect(remainingCount).toBe(2);
    expect(room.players.find((p) => p.id === "p2")!.isHost).toBe(true);
  });
});
