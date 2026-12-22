export interface LocalizedText {
  zh: string;
  en: string;
}

export interface HintPair {
  zh: string;
  en: string;
}

export interface QuizEntry {
  id: number;
  word: LocalizedText;
  realHint: HintPair;
  fakeHints: [HintPair, HintPair];
  desc: LocalizedText;
}

export type Phase = "lobby" | "roles" | "reading" | "discussion" | "picking" | "reveal";
export type ActiveRole = "guesser" | "truth" | "liar";
export type Role = ActiveRole | "spectator";
export type Difficulty = 1 | 2 | 3;
export type Outcome = "truth_found" | "bluff_won";

export interface PlayerRecord {
  id: string;
  token: string;
  name: string;
  colorIdx: number;
  score: number;
  isHost: boolean;
  connected: boolean;
  joinedAt: number;
}

export interface PublicPlayer {
  id: string;
  name: string;
  colorIdx: number;
  score: number;
  isHost: boolean;
  connected: boolean;
  joinedAt: number;
  inRound: boolean;
  ackedRole: boolean;
  readyReading: boolean;
}

export interface RoundState {
  number: number;
  participantIds: string[];
  guesserId: string;
  truthId: string;
  roles: Record<string, ActiveRole>;
  ackedRoleIds: string[];
  readyReadingIds: string[];
  questionId: number | null;
  publicHints: HintPair[];
  phaseEndsAt: number | null;
  enoughTargetId: string | null;
  enoughPlayedAt: number | null;
  pickedPlayerId: string | null;
  scoreDeltas: Record<string, number>;
  outcome: Outcome | null;
}

export interface RoomState {
  code: string;
  createdAt: number;
  updatedAt: number;
  phase: Phase;
  difficulty: Difficulty;
  prepSeconds: number;
  players: PlayerRecord[];
  usedQuestionIds: number[];
  recentGuesserIds: string[];
  round: RoundState | null;
}

export interface TopicView {
  id: number;
  word: LocalizedText;
  publicHints: HintPair[];
  desc: LocalizedText | null;
  realHint: HintPair | null;
}

export interface RevealView {
  roles: Record<string, ActiveRole>;
  guesserId: string;
  truthId: string;
  pickedPlayerId: string;
  scoreDeltas: Record<string, number>;
  outcome: Outcome;
}

export interface PlayerView {
  code: string;
  phase: Phase;
  difficulty: Difficulty;
  prepSeconds: number;
  deckSize: number;
  roundNumber: number;
  serverNow: number;
  me: {
    id: string;
    name: string;
    isHost: boolean;
    role: Role | null;
    inRound: boolean;
  };
  players: PublicPlayer[];
  round: {
    participantIds: string[];
    guesserId: string | null;
    ackedRoleIds: string[];
    readyReadingIds: string[];
    phaseEndsAt: number | null;
    enoughTargetId: string | null;
    enoughPlayedAt: number | null;
    pickedPlayerId: string | null;
  } | null;
  topic: TopicView | null;
  reveal: RevealView | null;
}

export type ClientMessage =
  | { type: "ping" }
  | { type: "update_settings"; difficulty?: Difficulty; prepSeconds?: number }
  | { type: "start_round" }
  | { type: "ack_role" }
  | { type: "draw_topic" }
  | { type: "reroll_topic" }
  | { type: "ready_reading" }
  | { type: "start_discussion" }
  | { type: "play_enough"; targetId: string }
  | { type: "enter_picking" }
  | { type: "submit_pick"; targetId: string }
  | { type: "next_round" }
  | { type: "return_lobby" }
  | { type: "kick_player"; targetId: string }
  | { type: "leave_room" };

export type ServerMessage =
  | { type: "state"; state: PlayerView }
  | { type: "error"; code: string; message: string }
  | { type: "pong"; now: number };

export interface RoomMeta {
  exists: true;
  code: string;
  phase: Phase;
  playerCount: number;
  maxPlayers: number;
  hostName: string;
}
