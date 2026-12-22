import { DECK_SIZE, QUIZ_DECK, getQuestionById } from "./quiz-data";
import type {
  ActiveRole,
  Difficulty,
  HintPair,
  Outcome,
  PlayerRecord,
  PlayerView,
  PublicPlayer,
  RevealView,
  Role,
  RoomState,
  TopicView
} from "./types";

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 10;
export const DEFAULT_PREP_SECONDS = 60;
export const MIN_PREP_SECONDS = 15;
export const MAX_PREP_SECONDS = 300;
export const ROOM_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const ROOM_CODE_LENGTH = 4;
export const MAX_NAME_LENGTH = 16;

export class GameError extends Error {
  constructor(
    public readonly code: string,
    message: string
  ) {
    super(message);
    this.name = "GameError";
  }
}

export type Rng = () => number;

function defaultRng(): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] / 0x100000000;
}

export function generateRoomCode(rng: Rng = defaultRng): string {
  let code = "";
  for (let i = 0; i < ROOM_CODE_LENGTH; i++) {
    const idx = Math.floor(rng() * ROOM_CODE_ALPHABET.length);
    code += ROOM_CODE_ALPHABET[idx];
  }
  return code;
}

export function normalizeRoomCode(input: string | null | undefined): string {
  if (!input) return "";
  return input
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, ROOM_CODE_LENGTH);
}

export function isValidRoomCode(code: string): boolean {
  if (code.length !== ROOM_CODE_LENGTH) return false;
  for (const ch of code) {
    if (!ROOM_CODE_ALPHABET.includes(ch)) return false;
  }
  return true;
}

export function sanitizePlayerName(raw: string | null | undefined): string {
  const cleaned = String(raw ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) {
    throw new GameError("INVALID_NAME", "Please enter a nickname.");
  }
  return Array.from(cleaned).slice(0, MAX_NAME_LENGTH).join("");
}

function shuffle<T>(items: T[], rng: Rng): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function pickRandom<T>(items: readonly T[], rng: Rng): T {
  const idx = Math.floor(rng() * items.length);
  return items[idx];
}

function nextColorIdx(players: PlayerRecord[]): number {
  const used = new Set(players.map((p) => p.colorIdx));
  for (let i = 0; i < MAX_PLAYERS; i++) {
    if (!used.has(i)) return i;
  }
  return players.length % MAX_PLAYERS;
}

function findPlayer(room: RoomState, playerId: string): PlayerRecord {
  const player = room.players.find((p) => p.id === playerId);
  if (!player) {
    throw new GameError("PLAYER_NOT_FOUND", "Player not in room.");
  }
  return player;
}

function requireHost(room: RoomState, actorId: string): PlayerRecord {
  const actor = findPlayer(room, actorId);
  if (!actor.isHost) {
    throw new GameError("NOT_HOST", "Only the host can do that.");
  }
  return actor;
}

function requireGuesser(room: RoomState, actorId: string): void {
  if (!room.round) {
    throw new GameError("NO_ROUND", "No active round.");
  }
  if (room.round.guesserId !== actorId) {
    throw new GameError("NOT_GUESSER", "Only the Guesser can do that.");
  }
}

export function createRoomState(
  code: string,
  hostName: string,
  hostId: string,
  hostToken: string,
  now: number = Date.now()
): RoomState {
  const normalized = normalizeRoomCode(code);
  if (!isValidRoomCode(normalized)) {
    throw new GameError("INVALID_ROOM_CODE", "Invalid room code.");
  }
  const cleanName = sanitizePlayerName(hostName);
  return {
    code: normalized,
    createdAt: now,
    updatedAt: now,
    phase: "lobby",
    difficulty: 2,
    prepSeconds: DEFAULT_PREP_SECONDS,
    players: [
      {
        id: hostId,
        token: hostToken,
        name: cleanName,
        colorIdx: 0,
        score: 0,
        isHost: true,
        connected: false,
        joinedAt: now
      }
    ],
    usedQuestionIds: [],
    recentGuesserIds: [],
    round: null
  };
}

export function addOrReconnectPlayer(
  room: RoomState,
  name: string,
  playerId: string | undefined,
  token: string | undefined,
  makeId: () => string,
  makeToken: () => string,
  now: number = Date.now()
): { player: PlayerRecord; reconnected: boolean } {
  if (playerId && token) {
    const existing = room.players.find((p) => p.id === playerId && p.token === token);
    if (existing) {
      if (name && name.trim()) {
        existing.name = sanitizePlayerName(name);
      }
      room.updatedAt = now;
      return { player: existing, reconnected: true };
    }
  }

  if (room.players.length >= MAX_PLAYERS) {
    throw new GameError("ROOM_FULL", "Room is full (max 10 players).");
  }

  const cleanName = sanitizePlayerName(name);
  const player: PlayerRecord = {
    id: makeId(),
    token: makeToken(),
    name: cleanName,
    colorIdx: nextColorIdx(room.players),
    score: 0,
    isHost: room.players.length === 0,
    connected: false,
    joinedAt: now
  };
  room.players.push(player);
  room.updatedAt = now;
  return { player, reconnected: false };
}

export function updateSettings(
  room: RoomState,
  actorId: string,
  patch: { difficulty?: Difficulty; prepSeconds?: number },
  now: number = Date.now()
): void {
  requireHost(room, actorId);
  if (room.phase !== "lobby" && room.phase !== "reveal") {
    throw new GameError("BAD_PHASE", "Settings can only be changed in the lobby.");
  }
  if (patch.difficulty !== undefined) {
    if (patch.difficulty !== 1 && patch.difficulty !== 2 && patch.difficulty !== 3) {
      throw new GameError("INVALID_DIFFICULTY", "Difficulty must be 1, 2, or 3.");
    }
    room.difficulty = patch.difficulty;
  }
  if (patch.prepSeconds !== undefined) {
    if (
      typeof patch.prepSeconds !== "number" ||
      !Number.isInteger(patch.prepSeconds) ||
      patch.prepSeconds < MIN_PREP_SECONDS ||
      patch.prepSeconds > MAX_PREP_SECONDS
    ) {
      throw new GameError(
        "INVALID_TIMER",
        `Timer must be an integer between ${MIN_PREP_SECONDS} and ${MAX_PREP_SECONDS} seconds.`
      );
    }
    room.prepSeconds = patch.prepSeconds;
  }
  room.updatedAt = now;
}

export function buildPublicHints(
  realHint: HintPair,
  fakeHints: [HintPair, HintPair],
  difficulty: Difficulty,
  rng: Rng = defaultRng
): HintPair[] {
  if (difficulty === 1) return [realHint];
  if (difficulty === 2) return shuffle([realHint, fakeHints[0], fakeHints[1]], rng);
  return [];
}

export function startNewRound(
  room: RoomState,
  actorId: string,
  now: number = Date.now(),
  rng: Rng = defaultRng
): void {
  requireHost(room, actorId);
  if (room.phase !== "lobby" && room.phase !== "reveal") {
    throw new GameError("BAD_PHASE", "A new round can only start from lobby or reveal.");
  }
  if (room.players.length < MIN_PLAYERS) {
    throw new GameError("NOT_ENOUGH_PLAYERS", `Need at least ${MIN_PLAYERS} players to start.`);
  }
  if (room.players.length > MAX_PLAYERS) {
    throw new GameError("TOO_MANY_PLAYERS", `Maximum ${MAX_PLAYERS} players allowed.`);
  }

  const participantIds = room.players.map((p) => p.id);
  const participantSet = new Set(participantIds);

  // Fair Guesser rotation across rounds
  const prunedRecent = room.recentGuesserIds.filter((id) => participantSet.has(id));
  let eligibleGuessers = participantIds.filter((id) => !prunedRecent.includes(id));
  let nextRecent = prunedRecent;
  if (eligibleGuessers.length === 0) {
    const lastGuesser = prunedRecent[prunedRecent.length - 1];
    eligibleGuessers =
      participantIds.length > 1
        ? participantIds.filter((id) => id !== lastGuesser)
        : participantIds;
    nextRecent = [];
  }
  const guesserId = pickRandom(eligibleGuessers, rng);
  room.recentGuesserIds = [...nextRecent, guesserId];

  // Random Truth-teller among non-guessers
  const nonGuessers = participantIds.filter((id) => id !== guesserId);
  const truthId = pickRandom(nonGuessers, rng);

  const roles: Record<string, ActiveRole> = {};
  for (const id of participantIds) {
    if (id === guesserId) roles[id] = "guesser";
    else if (id === truthId) roles[id] = "truth";
    else roles[id] = "liar";
  }

  const nextRoundNumber = (room.round?.number ?? 0) + 1;
  room.round = {
    number: nextRoundNumber,
    participantIds,
    guesserId,
    truthId,
    roles,
    ackedRoleIds: [],
    readyReadingIds: [],
    questionId: null,
    publicHints: [],
    phaseEndsAt: null,
    enoughTargetId: null,
    enoughPlayedAt: null,
    pickedPlayerId: null,
    scoreDeltas: {},
    outcome: null
  };
  room.phase = "roles";
  room.updatedAt = now;
}

export function ackRole(room: RoomState, actorId: string, now: number = Date.now()): void {
  if (room.phase !== "roles" || !room.round) {
    throw new GameError("BAD_PHASE", "Not in role reveal phase.");
  }
  if (!room.round.participantIds.includes(actorId)) {
    throw new GameError("SPECTATOR", "Spectators do not have a role this round.");
  }
  if (!room.round.ackedRoleIds.includes(actorId)) {
    room.round.ackedRoleIds.push(actorId);
    room.updatedAt = now;
  }
}

export function drawTopicForRound(
  room: RoomState,
  actorId: string,
  allowReroll: boolean,
  now: number = Date.now(),
  rng: Rng = defaultRng
): void {
  requireGuesser(room, actorId);
  const round = room.round!;

  if (allowReroll) {
    if (room.phase !== "reading") {
      throw new GameError("BAD_PHASE", "Can only reroll during the reading phase.");
    }
  } else {
    if (room.phase !== "roles") {
      throw new GameError("BAD_PHASE", "Topic can only be drawn from the roles phase.");
    }
  }

  const currentQuestionId = round.questionId;
  const usedSet = new Set(room.usedQuestionIds);
  let available = QUIZ_DECK.filter((q) => !usedSet.has(q.id));
  if (available.length === 0) {
    room.usedQuestionIds = currentQuestionId !== null ? [currentQuestionId] : [];
    available = QUIZ_DECK.filter((q) => q.id !== currentQuestionId);
  }
  if (available.length === 0) {
    available = [...QUIZ_DECK];
  }

  const entry = pickRandom(available, rng);
  if (!room.usedQuestionIds.includes(entry.id)) {
    room.usedQuestionIds.push(entry.id);
  }

  round.questionId = entry.id;
  round.publicHints = buildPublicHints(entry.realHint, entry.fakeHints, room.difficulty, rng);
  round.readyReadingIds = [];
  round.phaseEndsAt = now + room.prepSeconds * 1000;
  room.phase = "reading";
  room.updatedAt = now;
}

export function markReadyReading(room: RoomState, actorId: string, now: number = Date.now()): void {
  if (room.phase !== "reading" || !room.round) {
    throw new GameError("BAD_PHASE", "Not in reading phase.");
  }
  if (!room.round.participantIds.includes(actorId)) {
    throw new GameError("SPECTATOR", "Spectators cannot mark ready.");
  }
  if (!room.round.readyReadingIds.includes(actorId)) {
    room.round.readyReadingIds.push(actorId);
    room.updatedAt = now;
  }
}

export function enterDiscussion(
  room: RoomState,
  actorId: string | null,
  now: number = Date.now()
): void {
  if (room.phase !== "reading" || !room.round) {
    if (actorId === null) return; // idempotent alarm guard
    throw new GameError("BAD_PHASE", "Can only enter discussion from reading phase.");
  }
  if (actorId !== null) {
    requireGuesser(room, actorId);
  }
  room.phase = "discussion";
  room.round.phaseEndsAt = null;
  room.updatedAt = now;
}

export function playEnoughCard(
  room: RoomState,
  actorId: string,
  targetId: string,
  now: number = Date.now()
): void {
  if (room.phase !== "discussion" || !room.round) {
    throw new GameError("BAD_PHASE", "The ENOUGH card can only be played during discussion.");
  }
  requireGuesser(room, actorId);
  const round = room.round;

  if (round.enoughTargetId !== null) {
    throw new GameError("ENOUGH_ALREADY_USED", "The ENOUGH card has already been used and cannot be undone.");
  }
  if (targetId === round.guesserId) {
    throw new GameError("INVALID_TARGET", "You cannot use the ENOUGH card on yourself.");
  }
  if (!round.participantIds.includes(targetId)) {
    throw new GameError("INVALID_TARGET", "Target player is not in this round.");
  }

  round.enoughTargetId = targetId;
  round.enoughPlayedAt = now;
  room.updatedAt = now;
}

export function enterPicking(room: RoomState, actorId: string, now: number = Date.now()): void {
  if (room.phase !== "discussion" || !room.round) {
    throw new GameError("BAD_PHASE", "Can only enter picking from discussion phase.");
  }
  requireGuesser(room, actorId);
  room.phase = "picking";
  room.updatedAt = now;
}

export function submitPick(
  room: RoomState,
  actorId: string,
  targetId: string,
  now: number = Date.now()
): void {
  if (room.phase !== "picking" || !room.round) {
    throw new GameError("BAD_PHASE", "Not in picking phase.");
  }
  requireGuesser(room, actorId);
  const round = room.round;

  if (targetId === round.guesserId) {
    throw new GameError("CANNOT_PICK_SELF", "The Guesser cannot pick themselves.");
  }
  if (!round.participantIds.includes(targetId)) {
    throw new GameError("INVALID_TARGET", "Target player is not in this round.");
  }

  const scoreDeltas: Record<string, number> = {};
  let outcome: Outcome;

  if (targetId === round.truthId) {
    outcome = "truth_found";
    scoreDeltas[round.guesserId] = 1;
    scoreDeltas[round.truthId] = 1;
  } else {
    outcome = "bluff_won";
    scoreDeltas[targetId] = 1;
  }

  for (const [id, delta] of Object.entries(scoreDeltas)) {
    const p = room.players.find((pl) => pl.id === id);
    if (p) p.score += delta;
  }

  round.pickedPlayerId = targetId;
  round.scoreDeltas = scoreDeltas;
  round.outcome = outcome;
  room.phase = "reveal";
  room.updatedAt = now;
}

export function returnToLobby(room: RoomState, actorId: string, now: number = Date.now()): void {
  requireHost(room, actorId);
  if (room.phase !== "reveal" && room.phase !== "lobby") {
    throw new GameError("BAD_PHASE", "Can only return to lobby after reveal.");
  }
  room.phase = "lobby";
  room.updatedAt = now;
}

export function kickPlayer(
  room: RoomState,
  actorId: string,
  targetId: string,
  now: number = Date.now()
): void {
  requireHost(room, actorId);
  if (room.phase !== "lobby" && room.phase !== "reveal") {
    throw new GameError("BAD_PHASE", "Players can only be removed in the lobby or after reveal.");
  }
  if (targetId === actorId) {
    throw new GameError("INVALID_TARGET", "Host cannot kick themselves.");
  }
  const idx = room.players.findIndex((p) => p.id === targetId);
  if (idx === -1) {
    throw new GameError("PLAYER_NOT_FOUND", "Player not found.");
  }
  room.players.splice(idx, 1);
  room.recentGuesserIds = room.recentGuesserIds.filter((id) => id !== targetId);
  room.updatedAt = now;
}

export function leavePlayer(
  room: RoomState,
  actorId: string,
  now: number = Date.now()
): { removed: boolean; remainingCount: number } {
  const idx = room.players.findIndex((p) => p.id === actorId);
  if (idx === -1) {
    return { removed: false, remainingCount: room.players.length };
  }
  const [removed] = room.players.splice(idx, 1);
  room.recentGuesserIds = room.recentGuesserIds.filter((id) => id !== actorId);

  if (removed.isHost && room.players.length > 0) {
    const nextHost = [...room.players].sort((a, b) => a.joinedAt - b.joinedAt)[0];
    nextHost.isHost = true;
  }

  room.updatedAt = now;
  return { removed: true, remainingCount: room.players.length };
}

/**
 * Strictly projects room state for a single viewer.
 * Guarantees no tokens, hidden roles, or real descriptions ever leak.
 */
export function projectStateForPlayer(
  room: RoomState,
  playerId: string,
  now: number = Date.now()
): PlayerView {
  const meRecord = room.players.find((p) => p.id === playerId);
  if (!meRecord) {
    throw new GameError("PLAYER_NOT_FOUND", "Player not in room.");
  }

  const round = room.round;
  const inActivePhase = room.phase !== "lobby" && round !== null;
  const participantSet = new Set(round?.participantIds ?? []);
  const ackedSet = new Set(round?.ackedRoleIds ?? []);
  const readySet = new Set(round?.readyReadingIds ?? []);

  let myRole: Role | null = null;
  let inRound = false;
  if (inActivePhase && round) {
    if (round.roles[playerId]) {
      myRole = round.roles[playerId];
      inRound = true;
    } else {
      myRole = "spectator";
      inRound = false;
    }
  }

  const exposeGuesserId =
    round !== null &&
    (room.phase === "discussion" || room.phase === "picking" || room.phase === "reveal");

  let topic: TopicView | null = null;
  if (
    round &&
    round.questionId !== null &&
    (room.phase === "reading" ||
      room.phase === "discussion" ||
      room.phase === "picking" ||
      room.phase === "reveal")
  ) {
    const entry = getQuestionById(round.questionId);
    if (entry) {
      const canSeeDesc = room.phase === "reveal" || myRole === "truth";
      topic = {
        id: entry.id,
        word: entry.word,
        publicHints: round.publicHints,
        desc: canSeeDesc ? entry.desc : null,
        realHint: room.phase === "reveal" ? entry.realHint : null
      };
    }
  }

  let reveal: RevealView | null = null;
  if (
    room.phase === "reveal" &&
    round &&
    round.pickedPlayerId !== null &&
    round.outcome !== null
  ) {
    reveal = {
      roles: { ...round.roles },
      guesserId: round.guesserId,
      truthId: round.truthId,
      pickedPlayerId: round.pickedPlayerId,
      scoreDeltas: { ...round.scoreDeltas },
      outcome: round.outcome
    };
  }

  const players: PublicPlayer[] = room.players.map((p) => ({
    id: p.id,
    name: p.name,
    colorIdx: p.colorIdx,
    score: p.score,
    isHost: p.isHost,
    connected: p.connected,
    joinedAt: p.joinedAt,
    inRound: inActivePhase ? participantSet.has(p.id) : true,
    ackedRole: inActivePhase ? ackedSet.has(p.id) : false,
    readyReading: inActivePhase ? readySet.has(p.id) : false
  }));

  return {
    code: room.code,
    phase: room.phase,
    difficulty: room.difficulty,
    prepSeconds: room.prepSeconds,
    deckSize: DECK_SIZE,
    roundNumber: round?.number ?? 0,
    serverNow: now,
    me: {
      id: meRecord.id,
      name: meRecord.name,
      isHost: meRecord.isHost,
      role: myRole,
      inRound
    },
    players,
    round:
      round && inActivePhase
        ? {
            participantIds: [...round.participantIds],
            guesserId: exposeGuesserId ? round.guesserId : null,
            ackedRoleIds: [...round.ackedRoleIds],
            readyReadingIds: [...round.readyReadingIds],
            phaseEndsAt: round.phaseEndsAt,
            enoughTargetId: round.enoughTargetId,
            enoughPlayedAt: round.enoughPlayedAt,
            pickedPlayerId: room.phase === "reveal" ? round.pickedPlayerId : null
          }
        : null,
    topic,
    reveal
  };
}
