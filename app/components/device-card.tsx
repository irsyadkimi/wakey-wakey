import React from "react";
import classNames from "classnames";
import type { Device } from "~/data/devices";
import { CrocodileMascot } from "./crocodile-mascot";
import { useHatDropZone } from "./drag-hat";
import styles from "./device-card.module.css";

interface DeviceCardProps {
  device: Device;
  onClick?: () => void;
  mousePos?: { x: number; y: number };
  className?: string;
}

export function DeviceCard({ device, onClick, mousePos, className }: DeviceCardProps) {
  const sleeping = device.status === "offline";
  const waking = device.status === "waking";
  const { ref, isOver, isDragging } = useHatDropZone(device.id);

  // Only show drop zone highlight for offline/waking devices
  const showDropHint = isDragging && sleeping;

  return (
    <div
      ref={ref}
      className={classNames(
        styles.card,
        styles[device.status],
        isOver && sleeping ? styles.dropActive : "",
        className
      )}
      onClick={() => {
        if (!isDragging) onClick?.();
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick?.();
      }}
    >
      {/* Drop zone overlay hint */}
      {showDropHint && (
        <div className={styles.dropOverlay}>
          <span className={styles.dropOverlayText}>Drop hat here! 🎩</span>
        </div>
      )}

      <div className={styles.statusBadge + " " + styles[device.status]}>
        {device.status === "waking" ? "waking... ⚡" : device.status}
      </div>

      <div className={styles.iconWrapper}>
        <CrocodileMascot
          size={72}
          sleeping={sleeping}
          mousePos={mousePos}
        />
        {/* Device type icon badge */}
        <span className={styles.deviceIconBadge}>{device.icon}</span>
      </div>

      <h3 className={styles.name}>{device.name}</h3>

      <div className={styles.details}>
        <span className={styles.detail}>{device.ipAddress}</span>
        <span className={styles.detail}>{device.macAddress}</span>
      </div>

      {waking && <div className={styles.wakingBar} />}
    </div>
  );
}
