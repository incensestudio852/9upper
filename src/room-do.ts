import { DurableObject } from "cloudflare:workers";
import {
  GameError,
  MAX_PLAYERS,
  ackRole,
  addOrReconnectPlayer,
  createRoomState,
  drawTopicForRound,
  enterDiscussion,
  enterPicking,
  kickPlayer,
  leavePlayer,
  markReadyReading,
  playEnoughCard,
  projectStateForPlayer,
  returnToLobby,
  startNewRound,
  submitPick,
  updateSettings
} from "./game-logic";
import type { ClientMessage, RoomMeta, RoomState, ServerMessage } from "./types";

const IDLE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

export interface Env {
  GAME_ROOM: DurableObjectNamespace<GameRoom>;
  ASSETS: Fetcher;
}

interface SocketAttachment {
  playerId: string;
}

function generateToken(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function sendJson(ws: WebSocket, msg: ServerMessage): void {
  try {
    ws.send(JSON.stringify(msg));
  } catch {
    // Ignore stale socket write errors; close handler will reconcile.
  }
}

export class GameRoom extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS room_state (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          json TEXT NOT NULL
        )
      `);
    });
  }

  private loadRoom(): RoomState | null {
    const rows = this.ctx.storage.sql
      .exec<{ json: string }>("SELECT json FROM room_state WHERE id = 1")
      .toArray();
    if (rows.length === 0) return null;
    try {
      return JSON.parse(rows[0].json) as RoomState;
    } catch {
      return null;
    }
  }

  private saveRoom(room: RoomState): void {
    this.ctx.storage.sql.exec(
      "INSERT OR REPLACE INTO room_state (id, json) VALUES (1, ?)",
      JSON.stringify(room)
    );
  }

  private deleteRoom(): void {
    this.ctx.storage.sql.exec("DELETE FROM room_state WHERE id = 1");
  }

  private async syncAlarm(room: RoomState, now: number): Promise<void> {
    if (room.phase === "reading" && room.round?.phaseEndsAt) {
      await this.ctx.storage.setAlarm(Math.max(now + 250, room.round.phaseEndsAt));
    } else {
      await this.ctx.storage.setAlarm(now + IDLE_TTL_MS);
    }
  }

  private broadcastState(room: RoomState, now: number, kickedPlayerId?: string): void {
    const sockets = this.ctx.getWebSockets();
    const validIds = new Set(room.players.map((p) => p.id));

    for (const ws of sockets) {
      const attachment = ws.deserializeAttachment() as SocketAttachment | null;
      const playerId = attachment?.playerId;
      if (!playerId) continue;

      if (playerId === kickedPlayerId) {
        sendJson(ws, { type: "error", code: "KICKED", message: "You were removed from the room." });
        try {
          ws.close(4001, "Removed from room");
        } catch {
          // ignore
        }
        continue;
      }

      if (!validIds.has(playerId)) {
        try {
          ws.close(4002, "Session expired");
        } catch {
          // ignore
        }
        continue;
      }

      try {
        const view = projectStateForPlayer(room, playerId, now);
        sendJson(ws, { type: "state", state: view });
      } catch (err) {
        console.error({ event: "project_state_failed", playerId, error: String(err) });
      }
    }
  }

  private reconcileConnectedFlags(room: RoomState): void {
    const connectedIds = new Set<string>();
    for (const ws of this.ctx.getWebSockets()) {
      const attachment = ws.deserializeAttachment() as SocketAttachment | null;
      if (attachment?.playerId) connectedIds.add(attachment.playerId);
    }
    for (const player of room.players) {
      player.connected = connectedIds.has(player.id);
    }
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const now = Date.now();

    try {
      if (url.pathname === "/meta" && request.method === "GET") {
        const room = this.loadRoom();
        if (!room) {
          return Response.json({ exists: false }, { status: 404 });
        }
        const host = room.players.find((p) => p.isHost) ?? room.players[0];
        const meta: RoomMeta = {
          exists: true,
          code: room.code,
          phase: room.phase,
          playerCount: room.players.length,
          maxPlayers: MAX_PLAYERS,
          hostName: host?.name ?? ""
        };
        return Response.json(meta);
      }

      if (url.pathname === "/create" && request.method === "POST") {
        const existing = this.loadRoom();
        if (existing) {
          return Response.json(
            { error: "ROOM_EXISTS", message: "Room code already in use." },
            { status: 409 }
          );
        }
        const body = (await request.json()) as { code?: string; playerName?: string };
        const playerId = crypto.randomUUID();
        const token = generateToken();
        const room = createRoomState(body.code ?? "", body.playerName ?? "", playerId, token, now);
        this.saveRoom(room);
        await this.syncAlarm(room, now);
        return Response.json({ code: room.code, playerId, token }, { status: 201 });
      }

      if (url.pathname === "/join" && request.method === "POST") {
        const room = this.loadRoom();
        if (!room) {
          return Response.json(
            { error: "ROOM_NOT_FOUND", message: "Room not found." },
            { status: 404 }
          );
        }
        const body = (await request.json()) as {
          playerName?: string;
          playerId?: string;
          token?: string;
        };
        const { player, reconnected } = addOrReconnectPlayer(
          room,
          body.playerName ?? "",
          body.playerId,
          body.token,
          () => crypto.randomUUID(),
          generateToken,
          now
        );
        this.saveRoom(room);
        await this.syncAlarm(room, now);
        this.broadcastState(room, now);
        return Response.json({
          code: room.code,
          playerId: player.id,
          token: player.token,
          reconnected
        });
      }

      if (url.pathname === "/ws") {
        if (request.headers.get("Upgrade") !== "websocket") {
          return new Response("Expected WebSocket upgrade", { status: 426 });
        }
        const room = this.loadRoom();
        if (!room) {
          return Response.json({ error: "ROOM_NOT_FOUND", message: "Room not found." }, { status: 404 });
        }
        const playerId = url.searchParams.get("playerId") ?? "";
        const token = url.searchParams.get("token") ?? "";
        const player = room.players.find((p) => p.id === playerId && p.token === token);
        if (!player) {
          return Response.json({ error: "UNAUTHORIZED", message: "Invalid player session." }, { status: 401 });
        }

        // Close stale sockets for the same player before accepting the new one
        for (const stale of this.ctx.getWebSockets(playerId)) {
          try {
            stale.close(4000, "Replaced by new connection");
          } catch {
            // ignore
          }
        }

        const pair = new WebSocketPair();
        const [client, server] = Object.values(pair);

        this.ctx.acceptWebSocket(server, [playerId]);
        server.serializeAttachment({ playerId } satisfies SocketAttachment);

        player.connected = true;
        room.updatedAt = now;
        this.saveRoom(room);
        await this.syncAlarm(room, now);

        // Broadcast fresh state to everyone including the newly connected socket
        this.broadcastState(room, now);
        return new Response(null, { status: 101, webSocket: client });
      }

      return Response.json({ error: "NOT_FOUND" }, { status: 404 });
    } catch (err) {
      if (err instanceof GameError) {
        const status = err.code === "ROOM_FULL" ? 409 : 400;
        return Response.json({ error: err.code, message: err.message }, { status });
      }
      console.error({ event: "do_fetch_error", path: url.pathname, error: String(err) });
      return Response.json({ error: "INTERNAL_ERROR", message: "Server error." }, { status: 500 });
    }
  }

  async webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message !== "string") return;

    const attachment = ws.deserializeAttachment() as SocketAttachment | null;
    const playerId = attachment?.playerId;
    if (!playerId) return;

    let msg: ClientMessage;
    try {
      msg = JSON.parse(message) as ClientMessage;
    } catch {
      sendJson(ws, { type: "error", code: "BAD_JSON", message: "Malformed message." });
      return;
    }

    const now = Date.now();
    if (msg.type === "ping") {
      sendJson(ws, { type: "pong", now });
      return;
    }

    const room = this.loadRoom();
    if (!room) {
      sendJson(ws, { type: "error", code: "ROOM_NOT_FOUND", message: "Room no longer exists." });
      try {
        ws.close(4004, "Room closed");
      } catch {
        // ignore
      }
      return;
    }

    try {
      let kickedPlayerId: string | undefined;

      // Auto-advance overdue reading phase if an action arrives right after timer expiry
      if (room.phase === "reading" && room.round?.phaseEndsAt && now >= room.round.phaseEndsAt) {
        enterDiscussion(room, null, now);
      }

      switch (msg.type) {
        case "update_settings":
          updateSettings(
            room,
            playerId,
            { difficulty: msg.difficulty, prepSeconds: msg.prepSeconds },
            now
          );
          break;
        case "start_round":
        case "next_round":
          startNewRound(room, playerId, now);
          break;
        case "ack_role":
          ackRole(room, playerId, now);
          break;
        case "draw_topic":
          drawTopicForRound(room, playerId, false, now);
          break;
        case "reroll_topic":
          drawTopicForRound(room, playerId, true, now);
          break;
        case "ready_reading":
          markReadyReading(room, playerId, now);
          break;
        case "start_discussion":
          enterDiscussion(room, playerId, now);
          break;
        case "play_enough":
          playEnoughCard(room, playerId, String(msg.targetId ?? ""), now);
          break;
        case "enter_picking":
          enterPicking(room, playerId, now);
          break;
        case "submit_pick":
          submitPick(room, playerId, String(msg.targetId ?? ""), now);
          break;
        case "return_lobby":
          returnToLobby(room, playerId, now);
          break;
        case "kick_player":
          kickedPlayerId = String(msg.targetId ?? "");
          kickPlayer(room, playerId, kickedPlayerId, now);
          break;
        case "leave_room": {
          const { remainingCount } = leavePlayer(room, playerId, now);
          try {
            ws.close(1000, "Left room");
          } catch {
            // ignore
          }
          if (remainingCount === 0) {
            this.deleteRoom();
            await this.ctx.storage.deleteAlarm();
            return;
          }
          this.saveRoom(room);
          await this.syncAlarm(room, now);
          this.broadcastState(room, now);
          return;
        }
        default:
          throw new GameError("UNKNOWN_ACTION", "Unknown action.");
      }

      this.reconcileConnectedFlags(room);
      this.saveRoom(room);
      await this.syncAlarm(room, now);
      this.broadcastState(room, now, kickedPlayerId);
    } catch (err) {
      if (err instanceof GameError) {
        sendJson(ws, { type: "error", code: err.code, message: err.message });
        return;
      }
      console.error({ event: "ws_message_error", type: msg.type, playerId, error: String(err) });
      sendJson(ws, { type: "error", code: "INTERNAL_ERROR", message: "Server error." });
    }
  }

  private handleDisconnect(ws: WebSocket): void {
    const attachment = ws.deserializeAttachment() as SocketAttachment | null;
    const playerId = attachment?.playerId;
    if (!playerId) return;

    const otherActive = this.ctx.getWebSockets(playerId).some((s) => s !== ws);
    if (otherActive) return;

    const room = this.loadRoom();
    if (!room) return;
    const player = room.players.find((p) => p.id === playerId);
    if (!player || !player.connected) return;

    const now = Date.now();
    player.connected = false;
    room.updatedAt = now;
    this.saveRoom(room);
    this.broadcastState(room, now);
  }

  async webSocketClose(ws: WebSocket, code: number, reason: string, _wasClean: boolean): Promise<void> {
    this.handleDisconnect(ws);
    try {
      ws.close(code, reason);
    } catch {
      // socket may already be closed
    }
  }

  async webSocketError(ws: WebSocket, _error: unknown): Promise<void> {
    this.handleDisconnect(ws);
  }

  async alarm(): Promise<void> {
    const now = Date.now();
    const room = this.loadRoom();
    if (!room) return;

    if (room.phase === "reading" && room.round?.phaseEndsAt && now >= room.round.phaseEndsAt - 250) {
      enterDiscussion(room, null, now);
      this.reconcileConnectedFlags(room);
      this.saveRoom(room);
      this.broadcastState(room, now);
      await this.ctx.storage.setAlarm(now + IDLE_TTL_MS);
      return;
    }

    const activeSockets = this.ctx.getWebSockets().length;
    if (activeSockets === 0 && now - room.updatedAt >= IDLE_TTL_MS - 1000) {
      this.deleteRoom();
      return;
    }

    await this.syncAlarm(room, now);
  }
}
