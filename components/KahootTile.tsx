"use client";

/** Kahoot-style answer tiles: four fixed colour/shape pairs, in order. */
export const TILES = [
  { color: "#e11d48", shape: "▲" },
  { color: "#2563eb", shape: "◆" },
  { color: "#d97706", shape: "●" },
  { color: "#16a34a", shape: "■" },
  { color: "#7c3aed", shape: "★" },
] as const;

export function AnswerTile({
  index,
  text,
  selected,
  state,
  disabled,
  onClick,
}: {
  index: number;
  text: string;
  selected?: boolean;
  /** After the reveal: mark the right answer and dim the rest. */
  state?: "correct" | "wrong" | "idle";
  disabled?: boolean;
  onClick?: () => void;
}) {
  const tile = TILES[index % TILES.length];
  const dimmed = state === "wrong";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full text-left rounded-xl p-4 flex items-start gap-3 transition-all"
      style={{
        background: tile.color,
        opacity: dimmed ? 0.35 : 1,
        color: "#fff",
        border: selected ? "4px solid #0f172a" : "4px solid transparent",
        cursor: disabled ? "default" : "pointer",
        boxShadow: state === "correct" ? "0 0 0 4px #16a34a, 0 8px 24px rgba(0,0,0,0.2)" : "none",
      }}
    >
      <span className="text-2xl leading-none shrink-0" aria-hidden>
        {tile.shape}
      </span>
      <span className="text-base font-semibold leading-snug flex-1">{text}</span>
      {state === "correct" && <span className="text-xl shrink-0">✓</span>}
    </button>
  );
}
