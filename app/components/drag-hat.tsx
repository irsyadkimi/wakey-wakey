import React from "react";
import ReactDOM from "react-dom";
import styles from "./drag-hat.module.css";

interface DragHatProps {
  /** Called when hat is successfully dropped on a device drop zone */
  onDropOnDevice: (deviceId: string) => void;
}

/** Context so DeviceCard can register/unregister as a drop zone */
export const DragHatContext = React.createContext<{
  registerZone: (id: string, el: HTMLElement) => void;
  unregisterZone: (id: string) => void;
  dragging: boolean;
  overZone: string | null;
} | null>(null);

/** Provider wraps the device grid */
export function DragHatProvider({
  children,
  onDrop,
}: {
  children: React.ReactNode;
  onDrop: (deviceId: string) => void;
}) {
  const zones = React.useRef<Map<string, HTMLElement>>(new Map());
  const [dragging, setDragging] = React.useState(false);
  const [overZone, setOverZone] = React.useState<string | null>(null);
  const ghostRef = React.useRef<HTMLDivElement | null>(null);
  const startPos = React.useRef<{ x: number; y: number } | null>(null);

  const registerZone = React.useCallback((id: string, el: HTMLElement) => {
    zones.current.set(id, el);
  }, []);

  const unregisterZone = React.useCallback((id: string) => {
    zones.current.delete(id);
  }, []);

  const getZoneAtPoint = React.useCallback((x: number, y: number): string | null => {
    for (const [id, el] of zones.current.entries()) {
      const rect = el.getBoundingClientRect();
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        return id;
      }
    }
    return null;
  }, []);

  const handleMouseMove = React.useCallback(
    (e: MouseEvent) => {
      if (!dragging) return;
      if (ghostRef.current) {
        ghostRef.current.style.left = `${e.clientX - 20}px`;
        ghostRef.current.style.top = `${e.clientY - 20}px`;
      }
      setOverZone(getZoneAtPoint(e.clientX, e.clientY));
    },
    [dragging, getZoneAtPoint]
  );

  const handleMouseUp = React.useCallback(
    (e: MouseEvent) => {
      if (!dragging) return;
      const zone = getZoneAtPoint(e.clientX, e.clientY);
      if (zone) onDrop(zone);
      setDragging(false);
      setOverZone(null);
    },
    [dragging, getZoneAtPoint, onDrop]
  );

  React.useEffect(() => {
    if (dragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragging, handleMouseMove, handleMouseUp]);

  const startDrag = React.useCallback((x: number, y: number) => {
    startPos.current = { x, y };
    setDragging(true);
  }, []);

  return (
    <DragHatContext.Provider value={{ registerZone, unregisterZone, dragging, overZone }}>
      {children}
      {/* Ghost hat follows cursor */}
      {dragging &&
        ReactDOM.createPortal(
          <div
            ref={ghostRef}
            className={`${styles.ghost} ${styles.dragging}`}
            style={{ left: startPos.current?.x ?? 0, top: startPos.current?.y ?? 0 }}
          >
            🎩
          </div>,
          document.body
        )}
      {/* The draggable hat source shown in header */}
      <HatSource onStartDrag={startDrag} />
    </DragHatContext.Provider>
  );
}

function HatSource({ onStartDrag }: { onStartDrag: (x: number, y: number) => void }) {
  const ctx = React.useContext(DragHatContext);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <span
        className={`${styles.hat} ${ctx?.dragging ? styles.dragging : ""}`}
        onMouseDown={(e) => {
          e.preventDefault();
          onStartDrag(e.clientX - 20, e.clientY - 20);
        }}
        title="Drag the hat onto a sleeping device to wake it up!"
        aria-label="Drag hat to wake device"
      >
        🎩
      </span>
      <span className={styles.hintText}>drag to wake ↑</span>
    </div>
  );
}

/** Use this in DeviceCard to become a drop target */
export function useHatDropZone(deviceId: string) {
  const ctx = React.useContext(DragHatContext);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!ctx || !ref.current) return;
    ctx.registerZone(deviceId, ref.current);
    return () => ctx.unregisterZone(deviceId);
  }, [ctx, deviceId]);

  const isOver = ctx?.overZone === deviceId;
  const isDragging = ctx?.dragging ?? false;

  return { ref, isOver, isDragging };
}
