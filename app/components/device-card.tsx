import type React from "react";
import classNames from "classnames";
import type { Device } from "~/data/devices";
import styles from "./device-card.module.css";

interface DeviceCardProps {
  /**
   * The device data to display
   * @important
   */
  device: Device;
  /**
   * Callback when the card is clicked
   */
  onClick?: () => void;
  className?: string;
}

export function DeviceCard({ device, onClick, className }: DeviceCardProps) {
  return (
    <div
      className={classNames(styles.card, styles[device.status], className)}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick?.();
        }
      }}
    >
      {device.status === "offline" && <div className={styles.sleepIndicator}>💤</div>}

      <div className={styles.statusBadge + " " + styles[device.status]}>{device.status}</div>

      <div className={styles.iconWrapper}>{device.icon}</div>

      <h3 className={styles.name}>{device.name}</h3>

      <div className={styles.details}>
        <span className={styles.detail}>{device.ipAddress}</span>
        <span className={styles.detail}>{device.macAddress}</span>
      </div>
    </div>
  );
}
