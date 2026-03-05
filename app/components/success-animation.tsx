import React from "react";
import styles from "./success-animation.module.css";

interface SuccessAnimationProps {
  deviceName: string;
  onComplete?: () => void;
  className?: string;
}

const CONFETTI = ["🎉", "⭐", "✨", "🌟", "💫", "🎊", "⚡", "🎈", "🥳", "🎩"];

function randomBetween(a: number, b: number) {
  return a + Math.random() * (b - a);
}

interface Particle {
  id: number;
  emoji: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  rotV: number;
  scale: number;
  life: number;
}

export function SuccessAnimation({ deviceName, onComplete, className }: SuccessAnimationProps) {
  const [particles, setParticles] = React.useState<Particle[]>([]);

  React.useEffect(() => {
    // Spawn confetti
    const burst: Particle[] = Array.from({ length: 22 }, (_, i) => ({
      id: i,
      emoji: CONFETTI[Math.floor(Math.random() * CONFETTI.length)],
      x: 50,
      y: 40,
      vx: randomBetween(-18, 18),
      vy: randomBetween(-22, -6),
      rot: randomBetween(-180, 180),
      rotV: randomBetween(-8, 8),
      scale: randomBetween(0.8, 1.6),
      life: 1,
    }));
    setParticles(burst);

    const timer = setTimeout(() => onComplete?.(), 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Animate particles with rAF
  React.useEffect(() => {
    if (particles.length === 0) return;
    let frameId: number;
    const animate = () => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx * 0.07,
            y: p.y + p.vy * 0.07 + 0.18,
            vy: p.vy + 0.4,
            rot: p.rot + p.rotV,
            life: p.life - 0.012,
          }))
          .filter((p) => p.life > 0)
      );
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [particles.length > 0]);

  return (
    <div className={[styles.overlay, className ?? ""].join(" ")} onClick={onComplete}>
      {/* Confetti particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className={styles.particle}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.life,
            transform: `rotate(${p.rot}deg) scale(${p.scale})`,
          }}
        >
          {p.emoji}
        </span>
      ))}

      <div className={styles.content}>
        <div className={styles.hatReveal}>🎩</div>
        <div className={styles.icon}>🐊</div>
        <h2 className={styles.title}>Wakey-Wakey!</h2>
        <p className={styles.message}>
          <strong>{deviceName}</strong> is awake now! 🎉
        </p>
        <p className={styles.hint}>tap anywhere to dismiss</p>
      </div>
    </div>
  );
}
