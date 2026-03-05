/**
 * PuzzleLock — drag 3 emoji pieces into their matching slots to unlock.
 * onSolved() is called when all slots are correctly filled.
 */
import React from "react";
import ReactDOM from "react-dom";
import styles from "./puzzle-lock.module.css";

interface PuzzlePiece {
  id: string;
  emoji: string;
  label: string;
}

const PIECES: PuzzlePiece[] = [
  { id: "bolt",  emoji: "⚡", label: "power" },
  { id: "key",   emoji: "🔑", label: "key"   },
  { id: "croc",  emoji: "🐊", label: "croc"  },
];

// Slots expect pieces in a fixed order (shuffled visually)
const SLOT_ORDER = ["key", "bolt", "croc"] as const;

interface PuzzleLockProps {
  onSolved: () => void;
}

interface DragState {
  pieceId: string;
  x: number;
  y: number;
}

export function PuzzleLock({ onSolved }: PuzzleLockProps) {
  const [filled, setFilled] = React.useState<Record<string, boolean>>({});
  const [drag, setDrag] = React.useState<DragState | null>(null);
  const [overSlot, setOverSlot] = React.useState<string | null>(null);
  const slotRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const ghostRef = React.useRef<HTMLDivElement | null>(null);
  const solved = SLOT_ORDER.every((id) => filled[id]);

  React.useEffect(() => {
    if (solved) onSolved();
  }, [solved, onSolved]);

  const getSlotAtPoint = (x: number, y: number): string | null => {
    for (const id of SLOT_ORDER) {
      const el = slotRefs.current[id];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return id;
    }
    return null;
  };

  React.useEffect(() => {
    if (!drag) return;

    const onMove = (e: MouseEvent) => {
      if (ghostRef.current) {
        ghostRef.current.style.left = `${e.clientX - 24}px`;
        ghostRef.current.style.top  = `${e.clientY - 24}px`;
      }
      setOverSlot(getSlotAtPoint(e.clientX, e.clientY));
    };

    const onUp = (e: MouseEvent) => {
      const slot = getSlotAtPoint(e.clientX, e.clientY);
      // Correct slot = same id as piece
      if (slot && slot === drag.pieceId && !filled[slot]) {
        setFilled((prev) => ({ ...prev, [slot]: true }));
      }
      setDrag(null);
      setOverSlot(null);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [drag, filled]);

  const draggingPiece = PIECES.find((p) => p.id === drag?.pieceId);

  return (
    <div className={styles.wrapper}>
      <p className={styles.title}>Drag each piece to its slot to unlock 🔓</p>

      {/* Slots */}
      <div className={styles.slots}>
        {SLOT_ORDER.map((id) => {
          const piece = PIECES.find((p) => p.id === id)!;
          return (
            <div
              key={id}
              ref={(el) => { slotRefs.current[id] = el; }}
              className={[
                styles.slot,
                overSlot === id && drag?.pieceId === id ? styles.over : "",
                filled[id] ? styles.filled : "",
              ].join(" ")}
            >
              {filled[id] ? piece.emoji : ""}
              <span className={styles.slotLabel}>{piece.label}</span>
            </div>
          );
        })}
      </div>

      {/* Pieces (shuffled display order) */}
      {!solved && (
        <div className={styles.pieces}>
          {PIECES.map((piece) => (
            <div
              key={piece.id}
              className={[
                styles.piece,
                drag?.pieceId === piece.id ? styles.dragging : "",
                filled[piece.id] ? styles.placed : "",
              ].join(" ")}
              onMouseDown={(e) => {
                if (filled[piece.id]) return;
                e.preventDefault();
                setDrag({ pieceId: piece.id, x: e.clientX - 24, y: e.clientY - 24 });
              }}
              title={`Drag to "${piece.label}" slot`}
            >
              {piece.emoji}
            </div>
          ))}
        </div>
      )}

      {solved && (
        <div className={styles.solvedBanner}>✅ Puzzle solved! Enter your password below.</div>
      )}

      {/* Ghost */}
      {drag &&
        ReactDOM.createPortal(
          <div
            ref={ghostRef}
            className={styles.ghost}
            style={{ left: drag.x, top: drag.y }}
          >
            {draggingPiece?.emoji}
          </div>,
          document.body
        )}
    </div>
  );
}
