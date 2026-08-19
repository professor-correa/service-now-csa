"use client";

/**
 * Transport for the live quiz.
 *
 * The game itself is host-authoritative and only needs a broadcast channel:
 * the host publishes room state, players publish joins and answers. Two
 * transports implement that contract.
 *
 *  - "supabase" — used when NEXT_PUBLIC_SUPABASE_URL and
 *    NEXT_PUBLIC_SUPABASE_ANON_KEY are set. Real devices over the internet,
 *    no server of our own: Supabase Realtime just relays the messages and
 *    nothing is persisted.
 *  - "local" — BroadcastChannel fallback. Same browser only, which is enough
 *    to rehearse a round with the host screen in one tab and a player in
 *    another.
 */

export type Msg =
  | { type: "join"; playerId: string; name: string }
  | { type: "answer"; playerId: string; questionIndex: number; selected: number[]; elapsedMs: number }
  | { type: "state"; state: RoomState }
  | { type: "hello" };

export type Phase = "lobby" | "question" | "reveal" | "final";

export interface PlayerView {
  id: string;
  name: string;
  score: number;
  lastGain: number;
  answered: boolean;
}

export interface RoomState {
  phase: Phase;
  /** Index of the current question inside the round. */
  index: number;
  total: number;
  /** Question ids of the round, so players render the same content. */
  questionIds: number[];
  /** epoch ms when the current question ends; null outside a question. */
  endsAt: number | null;
  players: PlayerView[];
  /** Only sent during "reveal" and "final". */
  correct?: number[];
}

export interface Room {
  transport: "supabase" | "local";
  send(msg: Msg): void;
  onMessage(cb: (m: Msg) => void): () => void;
  close(): void;
}

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const hasRemoteTransport = Boolean(SUPABASE_URL && SUPABASE_KEY);

export function joinRoom(pin: string): Room {
  return hasRemoteTransport ? supabaseRoom(pin) : localRoom(pin);
}

function localRoom(pin: string): Room {
  const channel = new BroadcastChannel(`csa-kahoot-${pin}`);
  const listeners = new Set<(m: Msg) => void>();
  channel.onmessage = (e) => listeners.forEach((cb) => cb(e.data as Msg));
  return {
    transport: "local",
    send: (msg) => channel.postMessage(msg),
    onMessage: (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    close: () => channel.close(),
  };
}

function supabaseRoom(pin: string): Room {
  const listeners = new Set<(m: Msg) => void>();
  const queue: Msg[] = [];
  let ready = false;
  let channel: { send: (a: unknown) => void; unsubscribe: () => void } | null = null;

  import("@supabase/supabase-js").then(({ createClient }) => {
    const client = createClient(SUPABASE_URL!, SUPABASE_KEY!, {
      realtime: { params: { eventsPerSecond: 20 } },
    });
    const ch = client.channel(`csa-kahoot-${pin}`, { config: { broadcast: { self: false } } });
    ch.on("broadcast", { event: "msg" }, ({ payload }) => {
      listeners.forEach((cb) => cb(payload as Msg));
    }).subscribe((status: string) => {
      if (status !== "SUBSCRIBED") return;
      ready = true;
      channel = ch as unknown as { send: (a: unknown) => void; unsubscribe: () => void };
      queue.splice(0).forEach((m) => channel!.send({ type: "broadcast", event: "msg", payload: m }));
    });
  });

  return {
    transport: "supabase",
    send: (msg) => {
      if (ready && channel) channel.send({ type: "broadcast", event: "msg", payload: msg });
      else queue.push(msg);
    },
    onMessage: (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    close: () => channel?.unsubscribe(),
  };
}
