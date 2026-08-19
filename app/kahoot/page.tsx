"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Question } from "@/data/types";
import { quizPool, timeLimitFor, scoreFor, isAnswerCorrect, seededPick, newPin } from "@/data/kahoot";
import { joinRoom, Msg, Phase, PlayerView, Room, RoomState, hasRemoteTransport } from "@/lib/realtime";
import { AnswerTile } from "@/components/KahootTile";

interface Player extends PlayerView {
  answeredIndex: number;
}

export default function HostPage() {
  const [pin, setPin] = useState<string | null>(null);
  const [seed, setSeed] = useState(0);
  const [count, setCount] = useState(20);
  const [phase, setPhase] = useState<Phase>("lobby");
  const [index, setIndex] = useState(0);
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [now, setNow] = useState(Date.now());

  const room = useRef<Room | null>(null);
  const playersRef = useRef<Player[]>([]);
  playersRef.current = players;

  const round = useMemo<Question[]>(
    () => (pin ? seededPick(quizPool, count, seed) : []),
    [pin, count, seed],
  );
  const current = round[index];

  /** Everything the players need to render the same screen. */
  const buildState = useCallback(
    (over: Partial<RoomState> = {}): RoomState => ({
      phase,
      index,
      total: round.length,
      questionIds: round.map((q) => q.id),
      endsAt,
      players: playersRef.current.map(({ id, name, score, lastGain, answered }) => ({
        id, name, score, lastGain, answered,
      })),
      ...over,
    }),
    [phase, index, round, endsAt],
  );

  const broadcast = useCallback(
    (over: Partial<RoomState> = {}) => room.current?.send({ type: "state", state: buildState(over) }),
    [buildState],
  );

  // Open the room and handle joins and answers.
  useEffect(() => {
    if (!pin) return;
    const r = joinRoom(pin);
    room.current = r;
    const off = r.onMessage((m: Msg) => {
      if (m.type === "join") {
        setPlayers((prev) =>
          prev.some((p) => p.id === m.playerId)
            ? prev
            : [...prev, { id: m.playerId, name: m.name, score: 0, lastGain: 0, answered: false, answeredIndex: -1 }],
        );
      }
      if (m.type === "answer") {
        setPlayers((prev) =>
          prev.map((p) => {
            if (p.id !== m.playerId || p.answeredIndex === m.questionIndex) return p;
            const q = round[m.questionIndex];
            if (!q) return p;
            const right = isAnswerCorrect(q, m.selected);
            const gain = right ? scoreFor(m.elapsedMs, timeLimitFor(q)) : 0;
            return { ...p, score: p.score + gain, lastGain: gain, answered: true, answeredIndex: m.questionIndex };
          }),
        );
      }
    });
    return () => { off(); r.close(); room.current = null; };
  }, [pin, round]);

  // Heartbeat: keeps late joiners and reconnecting phones in sync.
  useEffect(() => {
    if (!pin) return;
    const t = setInterval(() => { setNow(Date.now()); broadcast(); }, 700);
    return () => clearInterval(t);
  }, [pin, broadcast]);

  useEffect(() => { broadcast(); }, [broadcast]);

  const everyoneAnswered = players.length > 0 && players.every((p) => p.answeredIndex === index);
  const timeLeft = endsAt ? Math.max(0, Math.ceil((endsAt - now) / 1000)) : 0;

  const reveal = useCallback(() => {
    setPhase("reveal");
    setEndsAt(null);
    const q = round[index];
    if (q) {
      const correct = Array.isArray(q.correct) ? q.correct : [q.correct];
      room.current?.send({ type: "state", state: buildState({ phase: "reveal", endsAt: null, correct }) });
    }
  }, [round, index, buildState]);

  // Auto-reveal when the clock runs out or everybody has answered.
  useEffect(() => {
    if (phase !== "question") return;
    if (timeLeft === 0 || everyoneAnswered) reveal();
  }, [phase, timeLeft, everyoneAnswered, reveal]);

  function start() {
    setPin(newPin());
    setSeed(Math.floor(Math.random() * 1e9));
  }

  function ask(i: number) {
    const q = round[i];
    if (!q) return;
    setPlayers((prev) => prev.map((p) => ({ ...p, answered: false, lastGain: 0 })));
    setIndex(i);
    setPhase("question");
    setEndsAt(Date.now() + timeLimitFor(q) * 1000);
  }

  const ranked = [...players].sort((a, b) => b.score - a.score);
  const joinUrl = typeof window === "undefined" ? "" : `${window.location.origin}/kahoot/play`;

  // ------------------------------------------------------------------ setup
  if (!pin) {
    return (
      <Shell>
        <div className="max-w-xl mx-auto py-16 flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold" style={{ color: "var(--text)" }}>Simulado ao vivo</h1>
            <p className="mt-2" style={{ color: "var(--text-muted)" }}>
              Modo competição estilo Kahoot. Conteúdo até o <strong>Lab 4.3.1</strong> — módulos 0 a 3
              e seções 4.1, 4.2 e 4.3. {quizPool.length} questões disponíveis no escopo.
            </p>
          </div>

          <div className="rounded-lg p-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <label className="text-sm font-semibold" style={{ color: "var(--text)" }}>Questões na rodada</label>
            <div className="flex gap-2 mt-3">
              {[10, 15, 20, 25].map((n) => (
                <button
                  key={n}
                  onClick={() => setCount(n)}
                  className="px-4 py-2 rounded text-sm font-semibold"
                  style={{
                    background: count === n ? "var(--blue)" : "var(--bg-surface)",
                    color: count === n ? "#fff" : "var(--text-muted)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {!hasRemoteTransport && (
            <div className="rounded-lg p-4 text-sm" style={{ background: "var(--amber-soft)", border: "1px solid var(--amber)", color: "var(--text)" }}>
              <strong>Modo local.</strong> Sem as chaves do Supabase configuradas, a sala só funciona
              entre abas do mesmo navegador — ótimo para ensaiar, mas os celulares dos alunos não vão
              conectar. Veja <code>README-kahoot.md</code>.
            </div>
          )}

          <button
            onClick={start}
            className="py-3 rounded text-base font-bold text-white"
            style={{ background: "var(--blue)" }}
          >
            Abrir sala
          </button>
          <Link href="/" className="text-sm text-center" style={{ color: "var(--text-muted)" }}>Voltar</Link>
        </div>
      </Shell>
    );
  }

  // ------------------------------------------------------------------ lobby
  if (phase === "lobby") {
    return (
      <Shell>
        <div className="max-w-3xl mx-auto py-12 flex flex-col items-center gap-8">
          <div className="text-center">
            <p className="text-sm uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>PIN da sala</p>
            <p className="text-7xl font-black tracking-[0.2em]" style={{ color: "var(--blue)" }}>{pin}</p>
            <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>
              Entre em <strong>{joinUrl}</strong> e digite o PIN
            </p>
          </div>

          <div className="w-full rounded-lg p-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <p className="text-sm font-semibold mb-3" style={{ color: "var(--text)" }}>
              {players.length} {players.length === 1 ? "aluno conectado" : "alunos conectados"}
            </p>
            <div className="flex flex-wrap gap-2">
              {players.map((p) => (
                <span key={p.id} className="px-3 py-1.5 rounded-full text-sm font-medium"
                  style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
                  {p.name}
                </span>
              ))}
              {players.length === 0 && (
                <span className="text-sm" style={{ color: "var(--text-dim)" }}>aguardando…</span>
              )}
            </div>
          </div>

          <button
            onClick={() => ask(0)}
            disabled={players.length === 0}
            className="px-10 py-3 rounded text-base font-bold text-white"
            style={{ background: "var(--green)", opacity: players.length === 0 ? 0.4 : 1 }}
          >
            Começar
          </button>
        </div>
      </Shell>
    );
  }

  // ------------------------------------------------------------------ podium
  if (phase === "final") {
    const podium = ranked.slice(0, 3);
    const medals = ["🥇", "🥈", "🥉"];
    return (
      <Shell>
        <div className="max-w-2xl mx-auto py-12 flex flex-col gap-8">
          <h1 className="text-3xl font-bold text-center" style={{ color: "var(--text)" }}>Pódio</h1>
          <div className="flex flex-col gap-3">
            {podium.map((p, i) => (
              <div key={p.id} className="flex items-center gap-4 rounded-xl p-5"
                style={{ background: "var(--bg-card)", border: `2px solid ${["#d97706", "#94a3b8", "#b45309"][i]}` }}>
                <span className="text-4xl">{medals[i]}</span>
                <span className="flex-1 text-xl font-bold" style={{ color: "var(--text)" }}>{p.name}</span>
                <span className="text-xl font-black" style={{ color: "var(--blue)" }}>{p.score}</span>
              </div>
            ))}
          </div>
          {ranked.length > 3 && (
            <div className="rounded-lg p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
              {ranked.slice(3).map((p, i) => (
                <div key={p.id} className="flex justify-between py-1 text-sm" style={{ color: "var(--text-muted)" }}>
                  <span>{i + 4}. {p.name}</span><span>{p.score}</span>
                </div>
              ))}
            </div>
          )}
          <Link href="/" className="text-sm text-center" style={{ color: "var(--text-muted)" }}>Encerrar</Link>
        </div>
      </Shell>
    );
  }

  // --------------------------------------------------------- question/reveal
  const correctIdx = current ? (Array.isArray(current.correct) ? current.correct : [current.correct]) : [];
  const answeredCount = players.filter((p) => p.answeredIndex === index).length;

  return (
    <Shell>
      <div className="max-w-4xl mx-auto py-8 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold" style={{ color: "var(--text-muted)" }}>
            Questão {index + 1} de {round.length}
          </span>
          <span className="text-xs px-2 py-1 rounded" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
            PIN {pin}
          </span>
          {phase === "question" ? (
            <span className="text-3xl font-black tabular-nums" style={{ color: timeLeft <= 5 ? "var(--red)" : "var(--text)" }}>
              {timeLeft}s
            </span>
          ) : (
            <span className="text-sm font-semibold" style={{ color: "var(--green)" }}>Resposta</span>
          )}
        </div>

        <div className="rounded-xl p-6" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
          <p className="text-xl font-bold leading-snug whitespace-pre-line" style={{ color: "var(--text)" }}>
            {current?.question}
          </p>
          {current?.type === "multiple" && (
            <p className="mt-2 text-sm" style={{ color: "var(--amber)" }}>Múltipla escolha — mais de uma correta</p>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          {current?.options.map((opt, i) => (
            <AnswerTile
              key={i}
              index={i}
              text={opt}
              disabled
              state={phase === "reveal" ? (correctIdx.includes(i) ? "correct" : "wrong") : "idle"}
            />
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm" style={{ color: "var(--text-muted)" }}>
            {answeredCount} de {players.length} responderam
          </span>
          {phase === "question" ? (
            <button onClick={reveal} className="px-6 py-2 rounded text-sm font-semibold text-white" style={{ background: "var(--text-muted)" }}>
              Encerrar agora
            </button>
          ) : (
            <button
              onClick={() => (index + 1 >= round.length ? setPhase("final") : ask(index + 1))}
              className="px-6 py-2 rounded text-sm font-bold text-white"
              style={{ background: "var(--blue)" }}
            >
              {index + 1 >= round.length ? "Ver pódio" : "Próxima"}
            </button>
          )}
        </div>

        {phase === "reveal" && (
          <div className="rounded-lg p-4" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--text-muted)" }}>Placar</p>
            {ranked.slice(0, 5).map((p, i) => (
              <div key={p.id} className="flex items-center gap-3 py-1.5">
                <span className="w-5 text-sm" style={{ color: "var(--text-dim)" }}>{i + 1}</span>
                <span className="flex-1 text-sm font-medium" style={{ color: "var(--text)" }}>{p.name}</span>
                {p.lastGain > 0 && <span className="text-xs font-semibold" style={{ color: "var(--green)" }}>+{p.lastGain}</span>}
                <span className="text-sm font-bold tabular-nums" style={{ color: "var(--blue)" }}>{p.score}</span>
              </div>
            ))}
          </div>
        )}

        {current?.source && phase === "reveal" && (
          <p className="text-xs text-center" style={{ color: "var(--text-dim)" }}>{current.source}</p>
        )}
      </div>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen px-4" style={{ background: "var(--bg)" }}>{children}</main>;
}
