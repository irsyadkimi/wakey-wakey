import React from "react";
import classNames from "classnames";
import { DEVICE_ICONS } from "~/data/devices";
import styles from "./icon-picker.module.css";

interface IconPickerProps {
  /**
   * The currently selected icon
   * @important
   */
  value: string;
  /**
   * Callback when an icon is selected
   */
  onChange: (icon: string) => void;
  /**
   * Label for the icon picker
   * @important
   */
  label?: string;
  className?: string;
}

export function IconPicker({ value, onChange, label = "Choose Icon", className }: IconPickerProps) {
  return (
    <div className={classNames(styles.container, className)}>
      <label className={styles.label}>{label}</label>
      <div className={styles.grid}>
        {DEVICE_ICONS.map((icon) => (
          <button
            key={icon}
            type="button"
            className={classNames(styles.iconButton, {
              [styles.selected]: icon === value,
            })}
            onClick={() => onChange(icon)}
            aria-label={`Select ${icon} icon`}
          >
            {icon}
          </button>
        ))}
      </div>
    </div>
  );
}
