import React from "react";
import styles from "./success-animation.module.css";

interface SuccessAnimationProps {
  /**
   * The device name that was woken up
   * @important
   */
  deviceName: string;
  /**
   * Callback when animation completes
   */
  onComplete?: () => void;
  className?: string;
}

export function SuccessAnimation({ deviceName, onComplete, className }: SuccessAnimationProps) {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={styles.overlay} onClick={onComplete}>
      <div className={styles.content}>
        <div className={styles.icon}>✨</div>
        <h2 className={styles.title}>Wakey-Wakey!</h2>
        <p className={styles.message}>{deviceName} is waking up! 🎉</p>
      </div>
    </div>
  );
}
