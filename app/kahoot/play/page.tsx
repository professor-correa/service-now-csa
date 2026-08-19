"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Question } from "@/data/types";
import { quizPool, timeLimitFor } from "@/data/kahoot";
import { joinRoom, Msg, Room, RoomState } from "@/lib/realtime";
import { AnswerTile } from "@/components/KahootTile";

export default function PlayPage() {
  const [pin, setPin] = useState("");
  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  const [state, setState] = useState<RoomState | null>(null);
  const [selected, setSelected] = useState<number[]>([]);
  const [sentIndex, setSentIndex] = useState(-1);
  const [now, setNow] = useState(Date.now());

  const room = useRef<Room | null>(null);
  const playerId = useRef<string>("");
  if (!playerId.current && typeof window !== "undefined") {
    playerId.current = window.crypto.randomUUID();
  }

  useEffect(() => {
    if (!joined) return;
    const r = joinRoom(pin);
    room.current = r;
    const off = r.onMessage((m: Msg) => {
      if (m.type === "state") setState(m.state);
    });
    // Keep announcing ourselves: the host may open the room after we do.
    const beat = setInterval(() => {
      r.send({ type: "join", playerId: playerId.current, name });
      setNow(Date.now());
    }, 1200);
    r.send({ type: "join", playerId: playerId.current, name });
    return () => { clearInterval(beat); off(); r.close(); room.current = null; };
  }, [joined, pin, name]);

  const question: Question | undefined = useMemo(() => {
    if (!state) return undefined;
    const id = state.questionIds[state.index];
    return quizPool.find((q) => q.id === id);
  }, [state]);

  // A new question resets the local selection.
  useEffect(() => { setSelected([]); }, [state?.index]);

  const me = state?.players.find((p) => p.id === playerId.current);
  const rank = state ? [...state.players].sort((a, b) => b.score - a.score).findIndex((p) => p.id === playerId.current) + 1 : 0;
  const answered = sentIndex === state?.index;

  function submit(picks: number[]) {
    if (!state || !question || answered) return;
    const limit = timeLimitFor(question);
    const startedAt = (state.endsAt ?? Date.now()) - limit * 1000;
    room.current?.send({
      type: "answer",
      playerId: playerId.current,
      questionIndex: state.index,
      selected: picks,
      elapsedMs: Math.max(0, Date.now() - startedAt),
    });
    setSentIndex(state.index);
  }

  // ------------------------------------------------------------------- join
  if (!joined) {
    return (
      <Shell>
        <form
          onSubmit={(e) => { e.preventDefault(); if (pin.length === 6 && name.trim()) setJoined(true); }}
          className="w-full max-w-sm flex flex-col gap-4"
        >
          <h1 className="text-2xl font-bold text-center" style={{ color: "var(--text)" }}>Entrar na sala</h1>
          <input
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="PIN"
            inputMode="numeric"
            className="w-full text-center text-3xl font-black tracking-[0.3em] py-4 rounded-lg"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text)" }}
          />
          <input
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, 24))}
            placeholder="Seu nome"
            className="w-full text-center text-lg py-3 rounded-lg"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text)" }}
          />
          <button
            type="submit"
            disabled={pin.length !== 6 || !name.trim()}
            className="py-3 rounded-lg text-base font-bold text-white"
            style={{ background: "var(--blue)", opacity: pin.length !== 6 || !name.trim() ? 0.4 : 1 }}
          >
            Entrar
          </button>
        </form>
      </Shell>
    );
  }

  // ------------------------------------------------------------------ lobby
  if (!state || state.phase === "lobby") {
    return (
      <Shell>
        <div className="text-center">
          <p className="text-2xl font-bold" style={{ color: "var(--text)" }}>{name}</p>
          <p className="mt-2" style={{ color: "var(--text-muted)" }}>
            {state ? "Você está dentro. Aguardando o professor começar…" : "Procurando a sala…"}
          </p>
          <div className="mt-6 text-3xl animate-pulse">⏳</div>
        </div>
      </Shell>
    );
  }

  // ----------------------------------------------------------------- podium
  if (state.phase === "final") {
    const podium = [...state.players].sort((a, b) => b.score - a.score).slice(0, 3);
    const mine = podium.findIndex((p) => p.id === playerId.current);
    return (
      <Shell>
        <div className="text-center w-full max-w-sm">
          <p className="text-5xl">{mine === 0 ? "🥇" : mine === 1 ? "🥈" : mine === 2 ? "🥉" : "🎯"}</p>
          <p className="mt-3 text-xl font-bold" style={{ color: "var(--text)" }}>
            {mine >= 0 ? `Você ficou em ${mine + 1}º!` : `${rank}º lugar`}
          </p>
          <p className="text-3xl font-black mt-1" style={{ color: "var(--blue)" }}>{me?.score ?? 0} pts</p>
          <div className="mt-6 rounded-lg p-4 text-left" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            {podium.map((p, i) => (
              <div key={p.id} className="flex justify-between py-1">
                <span style={{ color: "var(--text)" }}>{["🥇", "🥈", "🥉"][i]} {p.name}</span>
                <span className="font-bold" style={{ color: "var(--blue)" }}>{p.score}</span>
              </div>
            ))}
          </div>
        </div>
      </Shell>
    );
  }

  const correctIdx = state.correct ?? [];
  const gotItRight = state.phase === "reveal" && (me?.lastGain ?? 0) > 0;
  const limit = question ? timeLimitFor(question) : 20;
  const timeLeft = state.endsAt ? Math.max(0, Math.ceil((state.endsAt - now) / 1000)) : 0;

  // ---------------------------------------------------------------- reveal
  if (state.phase === "reveal") {
    return (
      <Shell>
        <div className="text-center w-full max-w-sm">
          <p className="text-5xl">{gotItRight ? "✅" : "❌"}</p>
          <p className="mt-3 text-xl font-bold" style={{ color: gotItRight ? "var(--green)" : "var(--red)" }}>
            {gotItRight ? `+${me?.lastGain}` : answered ? "Resposta errada" : "Sem resposta"}
          </p>
          <p className="mt-4 text-sm" style={{ color: "var(--text-muted)" }}>
            {me?.score ?? 0} pts · {rank}º lugar
          </p>
          <div className="mt-6 text-left rounded-lg p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>Correta</p>
            {question?.options.map((o, i) => correctIdx.includes(i) && (
              <p key={i} className="text-sm font-medium" style={{ color: "var(--text)" }}>{o}</p>
            ))}
          </div>
        </div>
      </Shell>
    );
  }

  // -------------------------------------------------------------- answering
  if (answered) {
    return (
      <Shell>
        <div className="text-center">
          <p className="text-5xl">📨</p>
          <p className="mt-3 text-xl font-bold" style={{ color: "var(--text)" }}>Resposta enviada</p>
          <p className="mt-1" style={{ color: "var(--text-muted)" }}>Aguardando os outros…</p>
        </div>
      </Shell>
    );
  }

  const multi = question?.type === "multiple";

  return (
    <div className="min-h-screen flex flex-col px-3 py-4 gap-3" style={{ background: "var(--bg)" }}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
          {state.index + 1}/{state.total}
        </span>
        <span className="text-2xl font-black tabular-nums" style={{ color: timeLeft <= 5 ? "var(--red)" : "var(--text)" }}>
          {timeLeft}
        </span>
        <span className="text-xs font-semibold" style={{ color: "var(--blue)" }}>{me?.score ?? 0} pts</span>
      </div>

      <p className="text-base font-bold leading-snug whitespace-pre-line" style={{ color: "var(--text)" }}>
        {question?.question}
      </p>
      {multi && (
        <p className="text-xs font-semibold" style={{ color: "var(--amber)" }}>
          Marque todas as corretas e confirme
        </p>
      )}

      <div className="flex-1 flex flex-col gap-2.5">
        {question?.options.map((opt, i) => (
          <AnswerTile
            key={i}
            index={i}
            text={opt}
            selected={selected.includes(i)}
            onClick={() => {
              if (multi) {
                setSelected((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
              } else {
                setSelected([i]);
                submit([i]);
              }
            }}
          />
        ))}
      </div>

      {multi && (
        <button
          onClick={() => submit(selected)}
          disabled={selected.length === 0}
          className="py-3 rounded-lg text-base font-bold text-white"
          style={{ background: "var(--blue)", opacity: selected.length === 0 ? 0.4 : 1 }}
        >
          Confirmar ({selected.length})
        </button>
      )}
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4" style={{ background: "var(--bg)" }}>
      {children}
    </main>
  );
}
