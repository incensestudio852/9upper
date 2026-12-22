import { generateRoomCode, isValidRoomCode, normalizeRoomCode } from "./game-logic";
import { DECK_SIZE } from "./quiz-data";
import { GameRoom, type Env } from "./room-do";

export { GameRoom };

const ROOM_META_RE = /^\/api\/rooms\/([^/]+)$/;
const ROOM_JOIN_RE = /^\/api\/rooms\/([^/]+)\/join$/;
const WS_ROUTE_RE = /^\/ws\/([^/]+)$/;

async function handleCreateRoom(request: Request, env: Env): Promise<Response> {
  let body: { playerName?: string };
  try {
    body = (await request.json()) as { playerName?: string };
  } catch {
    return Response.json({ error: "BAD_JSON", message: "Invalid JSON body." }, { status: 400 });
  }

  for (let attempt = 0; attempt < 6; attempt++) {
    const code = generateRoomCode();
    const stub = env.GAME_ROOM.getByName(code);
    const metaRes = await stub.fetch("https://do/meta");
    if (metaRes.status === 404) {
      const createRes = await stub.fetch("https://do/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, playerName: body.playerName ?? "" })
      });
      if (createRes.status === 409) continue;
      return createRes;
    }
  }

  return Response.json(
    { error: "CODE_EXHAUSTED", message: "Could not allocate a room code. Try again." },
    { status: 503 }
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    try {
      if (path === "/api/health" && request.method === "GET") {
        return Response.json({ ok: true, deckSize: DECK_SIZE });
      }

      if (path === "/api/rooms" && request.method === "POST") {
        return handleCreateRoom(request, env);
      }

      const metaMatch = path.match(ROOM_META_RE);
      if (metaMatch && request.method === "GET") {
        const code = normalizeRoomCode(decodeURIComponent(metaMatch[1]));
        if (!isValidRoomCode(code)) {
          return Response.json({ exists: false, error: "INVALID_ROOM_CODE" }, { status: 400 });
        }
        return env.GAME_ROOM.getByName(code).fetch("https://do/meta");
      }

      const joinMatch = path.match(ROOM_JOIN_RE);
      if (joinMatch && request.method === "POST") {
        const code = normalizeRoomCode(decodeURIComponent(joinMatch[1]));
        if (!isValidRoomCode(code)) {
          return Response.json({ error: "INVALID_ROOM_CODE", message: "Invalid room code." }, { status: 400 });
        }
        const body = await request.text();
        return env.GAME_ROOM.getByName(code).fetch("https://do/join", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body
        });
      }

      const wsMatch = path.match(WS_ROUTE_RE);
      if (wsMatch) {
        const code = normalizeRoomCode(decodeURIComponent(wsMatch[1]));
        if (!isValidRoomCode(code)) {
          return Response.json({ error: "INVALID_ROOM_CODE", message: "Invalid room code." }, { status: 400 });
        }
        const doUrl = new URL("https://do/ws");
        doUrl.search = url.search;
        return env.GAME_ROOM.getByName(code).fetch(new Request(doUrl.toString(), request));
      }

      return env.ASSETS.fetch(request);
    } catch (err) {
      console.error({ event: "worker_error", path, error: String(err) });
      return Response.json({ error: "INTERNAL_ERROR", message: "Unexpected error." }, { status: 500 });
    }
  }
};
